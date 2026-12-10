import { existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import process from "node:process"

const root = process.cwd()

const graphGlobalNodesOld =
  "Xu.forEach(function(i){ru.add(i)});for(var k=0;k<hu.length;k++)ru.add(hu[k])"

const graphGlobalNodesNew =
  'Xu.forEach(function(i){if(i==="tags"||i==="tags/"||i==="tags/index"||(!Re&&i.startsWith("tags/")))return;ru.add(i)});for(var k=0;k<hu.length;k++)ru.add(hu[k])'

const targets = [
  "node_modules/@quartz-community/graph/dist/index.js",
  "node_modules/@quartz-community/graph/dist/components/index.js",
]

for (const relative of targets) {
  const filePath = path.join(root, relative)
  if (!existsSync(filePath)) continue

  const source = readFileSync(filePath, "utf8")
  if (source.includes(graphGlobalNodesNew)) continue

  if (!source.includes(graphGlobalNodesOld)) {
    console.warn(`[graph-tags] skipped ${relative}: expected source not found`)
    continue
  }

  writeFileSync(filePath, source.replace(graphGlobalNodesOld, graphGlobalNodesNew))
  console.log(`[graph-tags] patched ${relative}`)
}
