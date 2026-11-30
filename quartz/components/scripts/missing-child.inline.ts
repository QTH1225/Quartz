type MissingChildNotice = {
  name: string
  registered: string
  url: string
  missingDate: string
  missingLocation: string
  photo: string
}

const displayLimit = 18
const previousDrawKey = "baobeihuijia-previous-notices"

function rankMissingChildNotices(entries: MissingChildNotice[]) {
  const eligible = new Map<string, MissingChildNotice>()
  for (const notice of entries) {
    const { name, registered, url, missingDate, missingLocation, photo } = notice ?? {}
    if (
      [name, registered, url, missingDate, missingLocation, photo].every(
        (field) => typeof field === "string" && field,
      )
    ) {
      eligible.set(url, notice)
    }
  }
  const shuffled = [...eligible.values()]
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
    const response = await fetch("./api/baobeihuijia?view=photos", {
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error("Missing child notice unavailable")
    const { notices } = await response.json()
    if (!Array.isArray(notices)) throw new Error("Invalid missing child notices")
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

document.addEventListener("nav", () => void showMissingChildNotices())
