import { readFileSync } from "fs"
import { join } from "path"
import { jsx } from "preact/jsx-runtime"

const css = `
footer {
  text-align: left;
  margin-bottom: 4rem;
  opacity: 0.7;
}

footer ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  gap: 1rem;
  margin-top: -1rem;
}
`

const defaults = {
  links: {},
  license: {
    text: "CC BY-NC-SA 4.0",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans",
  },
}

function getQuartzVersion() {
  try {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8"))
    return pkg.version ?? ""
  } catch {
    return ""
  }
}

export function Footer(userOpts = {}) {
  const opts = {
    ...defaults,
    ...userOpts,
    license: {
      ...defaults.license,
      ...(userOpts.license ?? {}),
    },
  }

  const version = getQuartzVersion()

  function Component({ displayClass, cfg }) {
    const year = new Date().getFullYear()
    const links = opts.links ?? {}
    const license = opts.license ?? defaults.license
    const basePath = cfg?.baseUrl
      ? new URL(`https://${cfg.baseUrl}`).pathname.replace(/\/$/, "")
      : ""

    return jsx("footer", {
      class: `${displayClass ?? ""}`,
      children: [
        jsx("p", {
          children: [
            "Created with ",
            jsx("a", {
              href: "https://quartz.jzhao.xyz/",
              children: ["Quartz", version ? ` v${version}` : ""],
            }),
            " \u00a9 ",
            year,
            " · ",
            jsx("a", {
              href: license.url,
              children: license.text,
            }),
          ],
        }),
        jsx("ul", {
          children: Object.entries(links).map(([text, link]) =>
            jsx("li", {
              children: jsx("a", {
                href:
                  text.toUpperCase() === "RSS" &&
                  basePath &&
                  link.startsWith("/") &&
                  !link.startsWith(`${basePath}/`)
                    ? `${basePath}${link}`
                    : link,
                children: text,
              }),
            }),
          ),
        }),
      ],
    })
  }

const uxScript = `
(() => {
  function activateAsyncKatex() {
    for (const link of document.querySelectorAll('link[data-katex-async="true"]')) {
      if (link.media !== "all") link.media = "all"
    }
  }

  function ensureBackToTop() {
    let btn = document.querySelector("button.back-to-top")
    if (!btn) {
      btn = document.createElement("button")
      btn.type = "button"
      btn.className = "back-to-top"
      btn.setAttribute("aria-label", "返回顶部")
      btn.setAttribute("title", "返回顶部")
      btn.hidden = true
      btn.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>'
      btn.addEventListener("click", () => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
      })
      document.body.appendChild(btn)
    }

    const updateVisibility = () => {
      const visible = window.scrollY > 360
      btn.hidden = !visible
      btn.classList.toggle("is-visible", visible)
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    window.addCleanup?.(() => window.removeEventListener("scroll", updateVisibility))
  }

  function ensureLightboxOverlay() {
    let overlay = document.querySelector(".image-lightbox-overlay")
    if (overlay) return overlay

    overlay = document.createElement("div")
    overlay.className = "image-lightbox-overlay"
    overlay.setAttribute("role", "dialog")
    overlay.setAttribute("aria-modal", "true")
    overlay.setAttribute("aria-label", "图片预览")
    overlay.hidden = true
    overlay.innerHTML =
      '<button type="button" class="image-lightbox-close" aria-label="关闭预览">&times;</button>' +
      '<figure class="image-lightbox-stage">' +
      '<img class="image-lightbox-img" alt="" />' +
      '<figcaption class="image-lightbox-caption"></figcaption>' +
      "</figure>"

    const close = () => {
      overlay.classList.remove("is-open")
      overlay.hidden = true
      document.body.classList.remove("lightbox-open")
    }

    overlay.addEventListener("click", (event) => {
      if (
        event.target === overlay ||
        event.target.closest(".image-lightbox-close") ||
        event.target.classList.contains("image-lightbox-img")
      ) {
        close()
      }
    })
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !overlay.hidden) close()
    })

    overlay._openImage = (src, alt, caption) => {
      const img = overlay.querySelector(".image-lightbox-img")
      const cap = overlay.querySelector(".image-lightbox-caption")
      if (img) {
        img.src = src
        img.alt = alt || ""
      }
      if (cap) {
        cap.textContent = caption || ""
        cap.hidden = !caption
      }
      overlay.hidden = false
      document.body.classList.add("lightbox-open")
      requestAnimationFrame(() => overlay.classList.add("is-open"))
    }

    document.body.appendChild(overlay)
    return overlay
  }

  function isExcludedImage(img) {
    const src = img.getAttribute("src") || ""
    if (!src) return true
    if (img.classList.contains("no-lightbox")) return true
    if (img.closest(".twikoo-comments")) return true
    if (/img\\.shields\\.io|readme-typing-svg\\.demolab\\.com|count\\.getloli\\.com/i.test(src)) {
      return true
    }
    const anchor = img.closest("a")
    if (anchor) {
      const href = anchor.getAttribute("href") || ""
      if (!/\\.(?:png|jpe?g|webp|gif|svg|avif)(?:[?#].*)?$/i.test(href)) return true
    }
    return false
  }

  function setupPageUx() {
    activateAsyncKatex()
    ensureBackToTop()

    const overlay = ensureLightboxOverlay()
    const cleanups = []

    for (const img of document.querySelectorAll("article img")) {
      if (isExcludedImage(img)) continue
      img.dataset.lightbox = "true"
      const handler = (event) => {
        const anchor = img.closest("a")
        if (anchor) event.preventDefault()
        const src = img.currentSrc || img.getAttribute("src") || ""
        if (!src) return
        const figcaption = img.closest("figure")?.querySelector("figcaption")?.textContent?.trim()
        const alt = (img.getAttribute("alt") || "").replace(/\\|\\s*\\d+(?:x\\d+)?\\s*$/i, "").trim()
        overlay._openImage(src, alt, figcaption || alt)
      }
      img.addEventListener("click", handler)
      cleanups.push(() => img.removeEventListener("click", handler))
    }

    for (const toc of document.querySelectorAll("details.mobile-toc")) {
      const onTocClick = (event) => {
        if (event.target.closest("a")) toc.open = false
      }
      toc.addEventListener("click", onTocClick)
      cleanups.push(() => toc.removeEventListener("click", onTocClick))
    }

    window.addCleanup?.(() => {
      for (const fn of cleanups) fn()
    })
  }

  document.addEventListener("nav", setupPageUx)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupPageUx, { once: true })
  } else {
    setupPageUx()
  }
})()
`

  Component.css = css
  Component.afterDOMLoaded = uxScript
  return Component
}
