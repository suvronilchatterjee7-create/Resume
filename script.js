const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia("(prefers-reduced-motion: reduce)")

/* Parallax: one scroll handler, at most one update per frame */
const hero = $(".hero"), main = $("main"), nav = $(".nav"), footer = $("footer")
const shots = $$(".shot"), drifts = $$("[data-drift]"), layers = $$("[data-hero]")
let hold = 0, queued = false
function measure() {
  hold = Math.max(0, hero.offsetHeight - innerHeight)
  hero.style.setProperty("--stick", -hold + "px")
  draw()
}
function draw() {
  queued = false
  const y = scrollY, vh = innerHeight, move = !calm.matches
  nav.classList.toggle("solid", main.getBoundingClientRect().top <= nav.offsetHeight)
  const here = y + vh > document.documentElement.scrollHeight - footer.offsetHeight / 2 ? "contact"
    : ["education", "skills", "projects"].find(id => $("#" + id).getBoundingClientRect().top < vh * .4)
  $$("a", nav).forEach(a => a.hash === "#" + here ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))

  // Opening: the name leaves fastest, the placings slowest
  const past = Math.min(Math.max(0, y - hold), vh * 1.2)
  layers.forEach(l => l.style.transform = move ? `translate3d(0,${-past * l.dataset.hero}px,0)` : "")

  // Screenshots slide inside their frames
  shots.forEach(s => {
    const r = s.getBoundingClientRect(), img = s.firstElementChild
    if (r.bottom < 0 || r.top > vh) return
    const p = (vh - r.top) / (vh + r.height)
    img.style.transform = move ? `translate3d(0,${-p * (img.offsetHeight - s.clientHeight)}px,0)` : ""
  })

  // Text beside a screenshot drifts at its own speed on wide screens
  drifts.forEach(d => {
    const r = d.parentElement.getBoundingClientRect()
    const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)))
    d.style.transform = move && innerWidth > 809 ? `translate3d(0,${p * d.dataset.drift * 2}px,0)` : ""
  })
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw) } }
addEventListener("scroll", queue, { passive: true })
addEventListener("resize", measure)
calm.addEventListener("change", measure)
new ResizeObserver(measure).observe(hero)

/* The opening and the footer sit behind the page, so jumps to them need help */
const go = top => scrollTo({ top, behavior: calm.matches ? "auto" : "smooth" })
const bottom = () => go(document.documentElement.scrollHeight)
$('.nav a[href="#contact"]').addEventListener("click", e => { e.preventDefault(); history.pushState(null, "", "#contact"); bottom() })
footer.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) bottom() })
hero.addEventListener("focusin", e => { if (e.target.matches(":focus-visible") && scrollY > hold) go(hold) })
if (location.hash === "#contact") addEventListener("load", bottom)

/* Groups of buttons where one is on */
const seg = (root, key, fn) => {
  const bs = $$(`[data-${key}]`, root)
  bs.forEach(b => b.addEventListener("click", () => { bs.forEach(x => x.setAttribute("aria-pressed", x === b)); fn(b.dataset[key]) }))
}

/* Screenshot viewer */
const viewer = $("#viewer")
shots.forEach(s => {
  const img = $("img", s)
  s.setAttribute("aria-label", "Enlarge screenshot: " + img.alt)
  s.addEventListener("click", () => { const v = $("img", viewer); v.src = img.src; v.alt = img.alt; viewer.showModal() })
})
viewer.addEventListener("click", e => { if (e.target.tagName !== "IMG") viewer.close() })

/* Ledger Lens: numbers from the project README */
{
  const w = $("#ledger-widget"), dots = $(".dots", w), cap = $(".cap", w)
  const views = {
    found: [515, i => i < 474 ? "on" : "", "Each dot is one of 515 irregularities planted in a synthetic dataset of 64,634 records. Ledger Lens found 474 of them."],
    missed: [515, i => i < 474 ? "" : "on", "It missed 41. Most are large amounts that look the same as this dataset’s normal orders."],
    alike: [271, () => "ring", "These are 271 legitimate records made to look suspicious. Ledger Lens flagged none of them."]
  }
  for (let i = 0; i < 515; i++) dots.append(document.createElement("i"))
  const show = v => {
    const [n, cls, text] = views[v]
    ;[...dots.children].forEach((d, i) => { d.className = cls(i); d.style.visibility = i < n ? "" : "hidden" })
    cap.textContent = text
  }
  seg(w, "view", show); show("found")
}

/* Intent: small masking demo, runs only in this page */
{
  const input = $("#mask-in"), out = $("#mask-out")
  const rules = [["email", /[\w.+-]+@[\w-]+\.[\w.-]+\w/], ["UPI", /[\w.-]{2,}@[a-z]{3,}/], ["card", /\b(?:\d{4}[ -]?){3}\d{4}\b/], ["Aadhaar", /\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/], ["PAN", /\b[A-Z]{5}\d{4}[A-Z]\b/]]
  const all = new RegExp(rules.map(r => `(${r[1].source})`).join("|"), "gi")
  const run = () => {
    out.replaceChildren()
    let last = 0
    for (const m of input.value.matchAll(all)) {
      const k = document.createElement("mark")
      k.textContent = "hidden " + rules[m.slice(1).findIndex(Boolean)][0]
      out.append(input.value.slice(last, m.index), k)
      last = m.index + m[0].length
    }
    out.append(input.value.slice(last))
  }
  input.addEventListener("input", run); run()
}

/* RescueSwarm: COCO annotations of frame rs_000001 */
{
  const people = [{"posture":"lying","box":[473,237,154,214],"kp":[535,431,542,437,527,434,550,435,520,430,567,412,512,402,594,385,496,368,612,361,488,338,570,344,533,337,576,301,542,295,586,259,548,252],"seg":[521,291,510,338,507,328,502,322,494,318,486,317,474,321,467,334,467,342,476,375,496,416,492,427,494,440,502,451,519,461,542,465,560,461,569,455,574,448,577,431,610,399,630,373,633,365,630,350,618,340,603,341,591,353,597,305,608,261,606,252,601,244,593,239,584,238,575,241,569,247,562,236,550,231,540,232,533,237,527,248]},{"posture":"upright","box":[285,113,153,144],"kp":[412,232,420,230,411,239,423,223,403,242,418,201,382,235,409,172,353,225,395,147,329,210,376,169,352,192,360,150,324,166,341,128,300,143],"seg":[354,112,341,108,328,112,321,124,323,137,307,124,300,122,291,125,281,135,281,150,322,191,314,197,309,207,310,216,316,226,345,243,381,255,393,266,403,268,413,266,427,259,441,245,449,228,447,213,438,201,428,164,410,134,402,129,393,127,383,131,377,139]}]
  const bones = [[16,14],[14,12],[17,15],[15,13],[12,13],[6,12],[7,13],[6,7],[6,8],[7,9],[8,10],[9,11],[2,3],[1,2],[1,3],[2,4],[3,5],[4,6],[5,7]]
  const w = $("#pose-widget"), svg = $(".pose", w), cap = $(".cap", w), hint = cap.textContent
  svg.classList.add("skeleton", "outline-on")
  const el = (t, a, p) => { const n = document.createElementNS("http://www.w3.org/2000/svg", t); for (const k in a) n.setAttribute(k, a[k]); p.append(n); return n }
  const groups = people.map(p => {
    const name = p.posture === "lying" ? "Lying, reach first" : "Upright"
    const g = el("g", { class: "person", tabindex: 0, role: "button", "aria-pressed": "false", "aria-label": `Person labelled ${p.posture}` }, svg)
    const points = p.seg.join(" ")
    el("polygon", { class: "outline", points }, g)
    const sk = el("g", { class: "sk" }, g), k = i => [p.kp[i * 2], p.kp[i * 2 + 1]]
    bones.forEach(([a, b]) => { const [x1, y1] = k(a - 1), [x2, y2] = k(b - 1); el("line", { x1, y1, x2, y2 }, sk) })
    for (let i = 0; i < 17; i++) { const [cx, cy] = k(i); el("circle", { cx, cy, r: 5 }, sk) }
    const [x, y, bw, bh] = p.box, lw = name.length * 10.4 + 24, lx = Math.max(8, x + bw / 2 - lw / 2), ly = y + bh + 22
    const po = el("g", { class: "po" }, g)
    el("rect", { x: lx, y: ly, width: lw, height: 34, rx: 4 }, po)
    el("text", { x: lx + 12, y: ly + 24 }, po).textContent = name
    el("polygon", { class: "hit-area", points }, g)
    const pick = () => {
      const on = !g.classList.contains("sel")
      groups.forEach(o => { o.classList.toggle("sel", o === g && on); o.setAttribute("aria-pressed", o === g && on) })
      svg.classList.toggle("picked", on)
      cap.textContent = on ? `This person is labelled ${p.posture}, with all 17 keypoints visible.` + (p.posture === "lying" ? " The label marks a likely casualty." : "") : hint
    }
    g.addEventListener("click", pick)
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } })
    return g
  })
  $$("[data-layer]", w).forEach(b => b.addEventListener("click", () =>
    b.setAttribute("aria-pressed", svg.classList.toggle(b.dataset.layer === "outline" ? "outline-on" : b.dataset.layer))))
}

/* Bar rows */
const bar = (label, value, share, thin) => {
  const d = document.createElement("div"), track = `<div class="b"><i style="transform:scaleX(${share})"></i></div>`
  d.className = "bar"
  d.innerHTML = thin ? `<span>${label}</span>${track}<b>${value}</b>` : `<div class="t"><span>${label}</span><b>${value}</b></div>${track}`
  return d
}

/* Highway: averages by congestion level, computed from the project's xlsx */
{
  const w = $("#highway-widget"), rows = [
    ["Average speed", [62.9, 59.8, 56.7], 80, v => v + " km/h"],
    ["Vehicles", [1518, 1754, 1905], 2400, v => v.toLocaleString("en-IN")],
    ["CO2 reading", [226.0, 252.3, 266.9], 340, v => v.toFixed(1)]]
  const bars = rows.map(r => bar(r[0], "", 0))
  $(".bars", w).append(...bars)
  const show = l => rows.forEach(([, v, max, f], i) => { $(".t b", bars[i]).textContent = f(v[l]); $("i", bars[i]).style.transform = `scaleX(${v[l] / max})` })
  seg(w, "level", l => show(+l)); show(0)
}

/* F1: top ten ExtraTrees importances, read from the project's chart */
{
  const w = $("#f1-widget"), cap = $(".cap", w)
  const f = [["Front-row start", 17.4, ""], ["Rookie proxy", 13.2, ""], ["Grid position", 12.8, "grid"], ["Form against grid", 7.7, "form"], ["Grid times form", 7.3, "form"], ["Rolling average finish", 6.5, "form"], ["Grid advantage", 6.0, "grid"], ["Grid squared", 5.4, "grid"], ["Last season’s rank", 4.1, "form"], ["Back marker", 3.8, ""]]
  const text = {
    all: "The ten features the ExtraTrees model leaned on most. A front-row start counts for more than anything else.",
    grid: "These features built from the starting position add up to 24.2% of the model’s total importance.",
    form: "These features built from recent form and championship rank add up to 25.6% of the model’s total importance."
  }
  const bars = f.map(([n, v]) => bar(n, v.toFixed(1) + "%", v / 17.4, true))
  $(".bars", w).append(...bars)
  const show = g => { f.forEach((r, i) => bars[i].classList.toggle("off", g !== "all" && r[2] !== g)); cap.textContent = text[g] }
  seg(w, "group", show); show("all")
}

/* URL shortener: same alphabet and method as encoder.py */
{
  const A = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", input = $("#url-id"), out = $("#url-out")
  const run = () => {
    input.value = input.value.replace(/\D/g, "")
    if (!input.value) { out.textContent = "Enter a number"; return }
    let n = Number(input.value), s = ""
    do { s = A[n % 62] + s; n = Math.floor(n / 62) } while (n > 0)
    out.textContent = s
  }
  input.addEventListener("input", run); run()
}

/* Skills point back to projects */
{
  const P = { netcoop: "NetCoop AI", ledger: "Ledger Lens", intent: "Intent", pose: "Pose dataset", simulator: "Mission simulator", highway: "Highway emissions", f1: "F1 positions", shortener: "URL shortener" }
  const uses = {
    "Python": Object.keys(P), "pandas": ["netcoop", "ledger", "highway", "f1"], "NumPy": ["netcoop", "simulator", "highway"], "SQLite": ["ledger", "shortener"], "Jupyter": ["highway", "f1"],
    "Excel dashboards": ["highway"], "KPIs": ["highway"], "scikit-learn": ["ledger", "f1"], "feature engineering": ["highway", "f1"], "cross-validation": ["f1"], "ensemble models": ["f1"],
    "multi-agent systems": ["netcoop"], "Model Context Protocol": ["netcoop"], "computer vision datasets": ["pose"], "Matplotlib": ["highway", "f1"], "Seaborn": ["highway", "f1"],
    "GitHub Actions": ["netcoop"], "pytest": ["netcoop", "simulator"], "FastAPI": ["ledger", "shortener"], "REST APIs": ["shortener"], "simulation": ["simulator"], "system design": ["simulator", "shortener"]
  }
  const used = $(".used")
  $$(".skills dd").forEach(dd => {
    const items = dd.textContent.split(", ")
    dd.textContent = ""
    items.forEach((s, i) => {
      if (i) dd.append(", ")
      if (!uses[s]) return dd.append(s)
      const b = document.createElement("button")
      b.type = "button"; b.textContent = s; b.setAttribute("aria-pressed", "false")
      b.addEventListener("click", () => {
        $$(".skills button").forEach(x => x.setAttribute("aria-pressed", x === b))
        used.replaceChildren(`Projects that use ${s}:`, ...uses[s].map(id => { const a = document.createElement("a"); a.href = "#" + id; a.textContent = P[id]; return a }))
      })
      dd.append(b)
    })
  })
  used.addEventListener("click", e => {
    if (e.target.tagName !== "A") return
    $$(".hit").forEach(x => x.classList.remove("hit"))
    $(e.target.hash).classList.add("hit")
  })
}

/* Copy email */
$("#copy").addEventListener("click", async e => {
  const b = e.target
  try { await navigator.clipboard.writeText("suvronil.chatterjee7@gmail.com"); b.textContent = "Email address copied" }
  catch { b.textContent = "Copy didn’t work, please select it" }
  setTimeout(() => b.textContent = "Copy email address", 2500)
})
measure()
