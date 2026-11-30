import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { collectVerifiedMissingChildNotices } from "../../cloud-functions/api/baobeihuijia.js"

const staticDirectory = join(process.argv[2] ?? "public", "static")

try {
  const notices = await collectVerifiedMissingChildNotices()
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
