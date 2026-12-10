import assert from "node:assert/strict"
import fs from "node:fs"
import test from "node:test"

const css = fs.readFileSync(new URL("./custom.scss", import.meta.url), "utf8")

test("article paragraphs and list prose stay left aligned without stretched CJK spacing", () => {
  assert.match(css, /\.center > article p,\s*\.center > article li\s*\{[^}]*text-align: left;/)
  assert.ok(!/\.center > article p,\s*\.center > article li\s*\{[^}]*text-align: justify/.test(css))
})

test("code remains left aligned and unhyphenated; navigation and comments are outside the scope", () => {
  assert.match(
    css,
    /\.center > article pre,\s*\.center > article pre code\s*\{[^}]*text-align: left;/,
  )
  assert.match(css, /\.center > article code\s*\{\s*hyphens: none;/)
  assert.ok(!css.includes("word-break: break-all"))
  assert.ok(!/\.twikoo-comments[^}]*text-align: justify/.test(css))
})
