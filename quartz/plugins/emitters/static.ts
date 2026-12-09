import { FilePath, QUARTZ, joinSegments } from "../../util/path"
import { QuartzEmitterPlugin } from "../types"
import fs from "fs"
import { glob } from "../../util/glob"
import { dirname } from "path"

export const Static: QuartzEmitterPlugin = () => ({
  name: "Static",
  async *emit({ argv, cfg }) {
    const staticPath = joinSegments(QUARTZ, "static")
    const fps = await glob("**", staticPath, cfg.configuration.ignorePatterns)
    const outputStaticPath = joinSegments(argv.output, "static")
    await fs.promises.mkdir(outputStaticPath, { recursive: true })
    for (const fp of fps) {
      const src = joinSegments(staticPath, fp) as FilePath
      const dest = joinSegments(outputStaticPath, fp) as FilePath
      await fs.promises.mkdir(dirname(dest), { recursive: true })
      await fs.promises.copyFile(src, dest)
      yield dest
    }
    const baseUrl = String(cfg.configuration.baseUrl ?? "").replace(/\/+$/, "")
    const robotsLines = ["User-agent: *", "Allow: /"]
    if (baseUrl) {
      robotsLines.push("", `Sitemap: https://${baseUrl}/sitemap.xml`)
    }
    const robotsDest = joinSegments(argv.output, "robots.txt") as FilePath
    await fs.promises.writeFile(robotsDest, `${robotsLines.join("\n")}\n`, "utf8")
    yield robotsDest
  },
  async *partialEmit() {},
})
