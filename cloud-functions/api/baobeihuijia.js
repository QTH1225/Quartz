import { fromHtml } from "hast-util-from-html"
import {
  maxSnapshotAge,
  noticeStore,
  preferredPoolSize,
  readStoredSnapshot,
  refreshStoredSnapshot,
} from "../baobeihuijia-storage.js"

const source = new URL("https://baobeihuijia.com/bbhj/channels/3.html")
const noticeLimit = 50
const candidateLimit = 64
const detailConcurrency = 8
const minimumPoolSize = 18
const cacheSeconds = 300
const retrySeconds = 60
const incomplete =
  /^(?:无(?:名(?:氏)?|资料|信息)?|未知|不详|不明|未填写|未取名|未公开|暂缺|暂无|没有|不知道|不清楚|某|孩子|宝宝|[男女](?:孩|婴)|[?？—–-]+)$/u
let cachedPool
let pendingPool
let pendingStoredRefresh

function hasClass(node, className) {
  return node?.type === "element" && node.properties.className?.includes(className)
}

function withClass(node, className) {
  if (hasClass(node, className)) return node
  for (const child of node?.children ?? []) {
    const match = withClass(child, className)
    if (match) return match
  }
}

function text(node) {
  return node?.type === "text" ? node.value : (node?.children ?? []).map(text).join("")
}

function* elements(node, tagName) {
  if (node.type === "element" && (tagName === undefined || node.tagName === tagName)) yield node
  for (const child of node.children ?? []) yield* elements(child, tagName)
}

function onSource(value, expectedPath) {
  if (typeof value !== "string" || !value || !URL.canParse(value, source)) return null
  const url = new URL(value, source)
  return url.origin === source.origin && expectedPath.test(url.pathname) ? url.href : null
}

function hasInformation(value) {
  return !!value && /\p{L}/u.test(value) && !incomplete.test(value)
}

function isFullDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
}

async function readPage(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: "text/html" },
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(4500)]),
  })
  if (!response.ok) throw new Error("Missing child notice source unavailable")
  return fromHtml(await response.text())
}

function collectCandidates(tree, notices) {
  for (const card of elements(tree, "div")) {
    if (!hasClass(card, "person-image")) continue

    const info = withClass(card, "person-agent-info")
    if (!info) continue
    const [heading] = elements(info, "a")
    const details = withClass(info, "person-agent-name")
    const url = onSource(details?.properties.href, /^\/bbhj\/contents\/3\/\d+\.html$/)
    const name = text(heading)
      .replace(/^\[\d+\]\s*/, "")
      .trim()
    const registered = text(withClass(info, "d-block")).match(/(\d{4}-\d{2}-\d{2})/)?.[1]
    if (!url || !hasInformation(name) || !isFullDate(registered) || notices.has(url)) continue
    if (/已(?:找到|寻回|团圆|结案)/.test(name)) continue

    const [image] = elements(card, "img")
    const photo = onSource(
      image?.properties.src,
      /^\/bbhj\/(?:upload|special)\/.+\.(?:jpe?g|png|webp)$/i,
    )
    if (!photo || /\/(?:none|no[-_]?image|default|placeholder)[^/]*\./i.test(photo)) continue

    notices.set(url, { name, registered, url, photo })
    if (notices.size === candidateLimit) break
  }
}

function archiveLink(tree, matches) {
  for (const link of elements(tree, "a")) {
    if (!matches(link)) continue
    const url = onSource(link.properties.href, /^\/bbhj\/channels\/3(?:_\d+)?\.html$/)
    if (url) return url
  }
}

async function readCandidates(signal) {
  const listing = await readPage(source, signal)
  const candidates = new Map()
  collectCandidates(listing, candidates)

  // The recent listing may contain only placeholders. Follow its published archive links.
  const lastPage = archiveLink(listing, (link) => text(link).trim() === "末页")
  if (lastPage && lastPage !== source.href && candidates.size < candidateLimit) {
    try {
      const archive = await readPage(lastPage, signal)
      collectCandidates(archive, candidates)
      const previousPage = archiveLink(archive, (link) => hasClass(link, "prev"))
      if (
        previousPage &&
        previousPage !== lastPage &&
        previousPage !== source.href &&
        candidates.size < candidateLimit
      ) {
        collectCandidates(await readPage(previousPage, signal), candidates)
      }
    } catch {
      // Continue with the official records already available.
    }
  }
  return [...candidates.values()]
}

async function addDetails(notice, signal) {
  try {
    const tree = await readPage(notice.url, signal)
    const facts = new Map()
    for (const row of elements(tree, "li")) {
      // The source puts some field values directly after the label.
      const label = text(withClass(row, "view-th")).trim()
      const match = /^(失踪时间|失踪地点)[：:]\s*(.*)$/.exec(label)
      if (!match) continue
      const value = text(withClass(row, "view-td")).trim() || match[2].trim()
      if (value) facts.set(match[1], value)
    }
    const missingDate = facts.get("失踪时间")
    const missingLocation = (facts.get("失踪地点") ?? "")
      .split(/[,，]/)
      .map((part) => part.trim())
      .filter(hasInformation)
      .join("，")
    if (isFullDate(missingDate) && missingLocation) {
      return { ...notice, missingDate, missingLocation }
    }
  } catch {
    // An unverified entry does not enter the pool.
  }
  return null
}

export async function collectMissingChildNotices() {
  const signal = AbortSignal.timeout(14500)
  const candidates = await readCandidates(signal)
  const inspected = []

  await Promise.all(
    Array.from({ length: Math.min(detailConcurrency, candidates.length) }, async (_, slot) => {
      for (
        let index = slot;
        index < candidates.length && !signal.aborted;
        index += detailConcurrency
      ) {
        inspected[index] = await addDetails(candidates[index], signal)
      }
    }),
  )
  return inspected.filter(Boolean).slice(0, noticeLimit)
}

async function photoAvailable(notice, signal) {
  try {
    const response = await fetch(notice.photo, {
      method: "HEAD",
      redirect: "error",
      signal: AbortSignal.any([signal, AbortSignal.timeout(3500)]),
    })
    return response.ok && response.headers.get("Content-Type")?.startsWith("image/")
  } catch {
    return false
  }
}

export async function collectVerifiedMissingChildNotices() {
  const candidates = await collectMissingChildNotices()
  const signal = AbortSignal.timeout(18000)
  const available = []
  await Promise.all(
    Array.from({ length: Math.min(detailConcurrency, candidates.length) }, async (_, slot) => {
      for (
        let index = slot;
        index < candidates.length && !signal.aborted;
        index += detailConcurrency
      ) {
        available[index] = await photoAvailable(candidates[index], signal)
      }
    }),
  )
  return candidates.filter((_, index) => available[index])
}

async function refreshPool(context) {
  if (context?.request) {
    try {
      const stored = await readStoredSnapshot(noticeStore())
      if (stored) {
        const expires = Math.min(
          Date.now() + cacheSeconds * 1000,
          stored.verifiedAt + maxSnapshotAge,
        )
        cachedPool = { ...stored, expires, source: "scheduled" }
        return
      }
    } catch {
      // The live source also works if project storage is temporarily unavailable.
    }
  }

  let notices = []
  try {
    notices = await collectMissingChildNotices()
  } catch {
    // An unavailable official listing is handled like an incomplete refresh.
  }

  const now = Date.now()
  const previousExpires = (cachedPool?.verifiedAt ?? 0) + maxSnapshotAge
  if (
    cachedPool &&
    previousExpires > now &&
    cachedPool.notices.length > notices.length &&
    notices.length < preferredPoolSize
  ) {
    cachedPool.expires = Math.min(previousExpires, now + retrySeconds * 1000)
    return
  }
  if (notices.length < minimumPoolSize) {
    throw new Error("Too few complete missing child notices with photos")
  }

  const ttl = notices.length >= preferredPoolSize ? cacheSeconds : retrySeconds
  cachedPool = { notices, verifiedAt: now, expires: now + ttl * 1000, source: "live" }
}

export async function onRequestGet(context) {
  try {
    if (!cachedPool || cachedPool.expires <= Date.now()) {
      pendingPool ??= refreshPool(context).finally(() => {
        pendingPool = undefined
      })
      await pendingPool
    }
    const maxAge = Math.max(0, Math.floor((cachedPool.expires - Date.now()) / 1000))
    return Response.json(
      { notices: cachedPool.notices, verifiedAt: cachedPool.verifiedAt, source: cachedPool.source },
      {
        headers: { "Cache-Control": `public, max-age=${maxAge}, s-maxage=${maxAge}` },
      },
    )
  } catch {
    return Response.json(
      { error: "notice_unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    )
  }
}

export async function onRequestPost() {
  const headers = { "Cache-Control": "no-store" }
  try {
    pendingStoredRefresh ??= refreshStoredSnapshot(
      noticeStore(),
      collectVerifiedMissingChildNotices,
    ).finally(() => {
      pendingStoredRefresh = undefined
    })
    const result = await pendingStoredRefresh
    if (result.state === "refreshed" && cachedPool) cachedPool.expires = 0
    return Response.json(result, { status: result.state === "insufficient" ? 502 : 200, headers })
  } catch {
    return Response.json({ state: "refresh_unavailable" }, { status: 503, headers })
  }
}
