import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { collectMissingChildNotices } from "../../cloud-functions/api/baobeihuijia.js"

const staticDirectory = join(process.argv[2] ?? "public", "static")

async function photoAvailable(notice) {
  try {
    const response = await fetch(notice.photo, {
      method: "HEAD",
      redirect: "error",
      signal: AbortSignal.timeout(3500),
    })
    return response.ok && response.headers.get("Content-Type")?.startsWith("image/")
  } catch {
    return false
  }
}

try {
  const candidates = await collectMissingChildNotices()
  const notices = []
  const batchSize = 8
  for (let start = 0; start < candidates.length; start += batchSize) {
    const batch = candidates.slice(start, start + batchSize)
    const available = await Promise.all(batch.map(photoAvailable))
    notices.push(...batch.filter((_, index) => available[index]))
  }

  if (notices.length < 18) throw new Error(`Only ${notices.length} verified photos available`)
  await mkdir(staticDirectory, { recursive: true })
  await writeFile(
    join(staticDirectory, "baobeihuijia-notices.json"),
    JSON.stringify({ verifiedAt: Date.now(), notices }),
    "utf8",
  )
  console.log(`Prepared ${notices.length} verified missing child notices for the 404 page`)
} catch (error) {
  console.warn(`Could not prepare the 404 notice fallback: ${error.message}`)
}
