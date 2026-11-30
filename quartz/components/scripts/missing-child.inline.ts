type MissingChildNotice = {
  name: string
  registered: string
  url: string
  missingDate: string
  missingLocation: string
  photo: string
}

type MissingChildPool = { notices: MissingChildNotice[]; expiresAt: number }

const displayLimit = 18
const fallbackLifetime = 48 * 60 * 60 * 1000
const previousDrawKey = "baobeihuijia-previous-notices"
let cachedNotices: MissingChildPool | undefined
let pendingNotices: { result: Promise<MissingChildNotice[]>; background: boolean } | undefined
let warmupScheduled = false

function completeNotices(value: unknown): MissingChildNotice[] {
  if (!Array.isArray(value)) throw new Error("Invalid missing child notices")
  const eligible = new Map<string, MissingChildNotice>()
  for (const notice of value) {
    const { name, registered, url, missingDate, missingLocation, photo } = notice ?? {}
    if (
      [name, registered, url, missingDate, missingLocation, photo].every(
        (field) => typeof field === "string" && field.trim(),
      )
    ) {
      eligible.set(url, notice)
    }
  }
  return [...eligible.values()]
}

async function fetchMissingChildPool(background: boolean): Promise<MissingChildPool> {
  const basePath = (document.body.dataset.basepath ?? "").replace(/\/$/, "")
  const priority = background ? "low" : "auto"
  let livePool: MissingChildPool | undefined
  try {
    const response = await fetch(`${basePath}/api/baobeihuijia?view=photos-v2`, {
      signal: AbortSignal.timeout(16500),
      priority,
    })
    if (!response.ok) throw new Error("Missing child notice unavailable")
    const { notices } = await response.json()
    const eligible = completeNotices(notices)
    const cacheControl = response.headers.get("Cache-Control") ?? ""
    const maxAge = Number(cacheControl.match(/(?:^|,\s*)max-age=(\d+)/i)?.[1] ?? 0)
    const age = Number(response.headers.get("Age") ?? 0)
    livePool = { notices: eligible, expiresAt: Date.now() + Math.max(0, maxAge - age) * 1000 }
    if (eligible.length >= displayLimit * 2) return livePool
  } catch {
    // A short or unavailable live pool can be replaced by a recently verified fallback.
  }

  try {
    const response = await fetch(`${basePath}/static/baobeihuijia-notices.json`, {
      signal: AbortSignal.timeout(3000),
      priority,
    })
    if (!response.ok) throw new Error("Missing child notice fallback unavailable")
    const { notices, verifiedAt } = await response.json()
    const now = Date.now()
    const eligible = completeNotices(notices)
    if (
      typeof verifiedAt === "number" &&
      verifiedAt <= now &&
      verifiedAt + fallbackLifetime > now &&
      eligible.length >= displayLimit &&
      eligible.length > (livePool?.notices.length ?? 0)
    ) {
      return { notices: eligible, expiresAt: Math.min(verifiedAt + fallbackLifetime, now + 60000) }
    }
  } catch {
    // An unavailable backup must not discard a usable live pool.
  }

  if (livePool && livePool.notices.length >= displayLimit) return livePool
  throw new Error("Too few complete missing child notices with photos")
}

function loadMissingChildNotices(background = false): Promise<MissingChildNotice[]> {
  if (cachedNotices && cachedNotices.expiresAt > Date.now()) {
    return Promise.resolve(cachedNotices.notices)
  }
  if (pendingNotices) {
    return !background && pendingNotices.background
      ? pendingNotices.result.catch(() => loadMissingChildNotices())
      : pendingNotices.result
  }

  const result = fetchMissingChildPool(background)
    .then((pool) => {
      cachedNotices = pool
      return pool.notices
    })
    .finally(() => {
      pendingNotices = undefined
    })
  pendingNotices = { result, background }
  return result
}

function warmMissingChildNotices() {
  if (warmupScheduled) return
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }
  ).connection
  if (connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType ?? "")) return

  warmupScheduled = true
  const warm = () => {
    if (document.body.dataset.slug === "404") return
    void loadMissingChildNotices(true).catch(() => {})
  }
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(warm)
  } else {
    window.setTimeout(warm, 1500)
  }
}

function rankMissingChildNotices(entries: MissingChildNotice[]) {
  const shuffled = [...entries]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1))
    const selected = shuffled[swap]
    shuffled[swap] = shuffled[index]
    shuffled[index] = selected
  }

  let previousUrls = new Set<string>()
  try {
    const stored = JSON.parse(sessionStorage.getItem(previousDrawKey) ?? "[]")
    if (Array.isArray(stored)) previousUrls = new Set(stored)
  } catch {
    // The draw still works when session storage is unavailable.
  }

  return [
    ...shuffled.filter((notice) => !previousUrls.has(notice.url)),
    ...shuffled.filter((notice) => previousUrls.has(notice.url)),
  ]
}

function rememberMissingChildDraw(grid: HTMLElement) {
  const urls = Array.from(
    grid.querySelectorAll<HTMLAnchorElement>(".missing-child-source"),
    (link) => link.href,
  )
  if (!urls.length) return
  try {
    sessionStorage.setItem(previousDrawKey, JSON.stringify(urls))
  } catch {
    // A blocked storage write must not prevent rendering the notices.
  }
}

function makeMissingChildCard(
  template: HTMLTemplateElement,
  notice: MissingChildNotice,
  onBrokenPhoto: (card: HTMLElement) => void,
) {
  const card = template.content.firstElementChild!.cloneNode(true) as HTMLElement
  card.querySelector(".missing-child-name")!.textContent = notice.name
  card.querySelector<HTMLAnchorElement>(".missing-child-source")!.href = notice.url
  card.querySelector(".missing-child-date dd")!.textContent = notice.missingDate
  card.querySelector(".missing-child-location dd")!.textContent = notice.missingLocation
  card.querySelector(".missing-child-registration dd")!.textContent = notice.registered

  const image = card.querySelector<HTMLImageElement>(".missing-child-photo")!
  image.addEventListener("error", () => onBrokenPhoto(card), { once: true })
  image.src = notice.photo
  return card
}

async function showMissingChildNotices() {
  const grid = document.querySelector<HTMLElement>(".missing-child-grid")
  const template = document.querySelector<HTMLTemplateElement>(".missing-child-template")
  const status = document.querySelector<HTMLElement>(".missing-child-status")
  if (!grid || !template || !status || grid.dataset.requested) return

  grid.dataset.requested = "true"
  status.textContent = status.dataset.loading ?? ""
  try {
    const notices = await loadMissingChildNotices()
    if (!grid.isConnected) return

    const ordered = rankMissingChildNotices(notices)
    const initial = ordered.slice(0, displayLimit)
    if (!initial.length) throw new Error("No complete missing child notices to display")
    let nextIndex = initial.length
    const replaceBrokenPhoto = (card: HTMLElement) => {
      if (!card.isConnected) return
      const next = ordered[nextIndex]
      if (next) {
        nextIndex++
        card.replaceWith(makeMissingChildCard(template, next, replaceBrokenPhoto))
      } else {
        card.remove()
      }
      rememberMissingChildDraw(grid)
      if (!grid.childElementCount) status.textContent = status.dataset.unavailable ?? ""
    }

    grid.replaceChildren(
      ...initial.map((notice) => makeMissingChildCard(template, notice, replaceBrokenPhoto)),
    )
    rememberMissingChildDraw(grid)
    status.textContent = ""
  } catch {
    status.textContent = status.dataset.unavailable ?? ""
  }
}

document.addEventListener("nav", () => {
  if (document.body.dataset.slug === "404") {
    void showMissingChildNotices()
  } else {
    warmMissingChildNotices()
  }
})
