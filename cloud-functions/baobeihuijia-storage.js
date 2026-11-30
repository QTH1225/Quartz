import { getStore } from "@edgeone/pages-blob"

export const preferredPoolSize = 36
export const maxSnapshotAge = 48 * 60 * 60 * 1000

const snapshotKey = "latest.json"
const attemptKey = "last-refresh-attempt.json"
const refreshAfter = 20 * 60 * 60 * 1000
const retryAfter = 60 * 60 * 1000
const interruptedRetryAfter = 5 * 60 * 1000

export function noticeStore() {
  return getStore("baobeihuijia-notices")
}

export async function readStoredSnapshot(store, consistency = "eventual", now = Date.now()) {
  const snapshot = await store.get(snapshotKey, { type: "json", consistency })
  if (
    Array.isArray(snapshot?.notices) &&
    snapshot.notices.length >= preferredPoolSize &&
    Number.isFinite(snapshot.verifiedAt) &&
    snapshot.verifiedAt <= now &&
    now - snapshot.verifiedAt < maxSnapshotAge
  ) {
    return snapshot
  }
}

export async function refreshStoredSnapshot(store, collect, now = Date.now) {
  const startedAt = now()
  const previous = await readStoredSnapshot(store, "strong", startedAt)
  if (previous && startedAt - previous.verifiedAt < refreshAfter) {
    return { state: "fresh", count: previous.notices.length, verifiedAt: previous.verifiedAt }
  }

  const attempt = await store.get(attemptKey, { type: "json", consistency: "strong" })
  const cooldown = attempt?.finishedAt ? retryAfter : interruptedRetryAfter
  if (Number.isFinite(attempt?.startedAt) && startedAt - attempt.startedAt < cooldown) {
    return {
      state: "cooldown",
      count: previous?.notices.length ?? 0,
      lastVerifiedCount: attempt.count,
    }
  }

  await store.setJSON(attemptKey, { startedAt })
  const notices = await collect().catch(() => [])
  const finishedAt = now()
  await store.setJSON(attemptKey, { startedAt, finishedAt, count: notices.length })
  if (notices.length < preferredPoolSize) {
    return { state: "insufficient", count: notices.length }
  }

  const verifiedAt = finishedAt
  const latest = await readStoredSnapshot(store, "strong", verifiedAt)
  if (latest && latest.verifiedAt > startedAt) {
    return { state: "fresh", count: latest.notices.length, verifiedAt: latest.verifiedAt }
  }
  await store.setJSON(snapshotKey, { notices, verifiedAt })
  return { state: "refreshed", count: notices.length, verifiedAt }
}
