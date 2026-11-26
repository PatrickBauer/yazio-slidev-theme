# Yazio Slidev Theme

A reusable, Yazio-branded starter for [Slidev](https://sli.dev) decks. Clone it, edit `slides.md`, and you have an on-brand presentation in minutes. `slides.md` doubles as a live cheat-sheet: every slide type and layout helper is demoed inside it.

Not a developer? Use the **`/yazio-slides-slidev`** skill in Claude Code (Code tab, pick a folder, turn on Auto mode) and it will install what's needed, set this theme up, and build a starter deck for you.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Slidev prints (default `http://localhost:3030`). Edit `slides.md` and it hot-reloads.

Export when you're done:

```bash
npm run build    # static site into dist/
npm run export   # PDF (installs playwright-chromium on first run)
```

## What's in here

| File | What it is |
|---|---|
| `slides.md` | Your deck. Content + speaker notes. Also demoes every layout. |
| `styles/index.css` | The Yazio theme: brand colors, slide types, layout helpers. |
| `global-top.vue` | Logo + badge shown on every slide. Edit the badge text here. |
| `public/` | Images for slides (referenced as `/name.ext`). |

## Writing slides

- `---` on its own line separates slides.
- Frontmatter above each slide picks the layout, e.g. `class: vcenter`.
- `<!-- ... -->` is a speaker note (presenter view only, never on the slide).
- `mdc: true` (already set) lets you mix HTML and markdown. Leave a blank line inside `<div>` blocks so the markdown inside renders.

## Slide types (`class:`)

| Class | Look |
|---|---|
| `cover` | Centered title slide. Use `<div class="subtitle">` under the `#` heading. |
| `separator` | Full mint section divider. Use `<div class="kicker">01</div>`, an `#` title, and `<div class="subline">`. |
| `vcenter` | Vertically centered content. Good for sparse slides. |
| `title` | Bold title slide: copy on the left (`.kicker` pill, `#` with `.hl`, `.subtitle`, `.pills`), a Yettie (`<img class="mascot">`) on the right. Also good as a closing slide. |
| *(none)* | Standard top-aligned content slide. |

## Layout helpers (CSS classes)

| Class | What it does |
|---|---|
| `.cols-2` / `.cols-3` / `.cols-4` / `.cols-5` | Equal-width column grids. |
| `.box` | A cream card. Put boxes inside a `.cols-*` grid. |
| `.box .tag` | Small uppercase label inside a box (`<span class="tag">…</span>`). |
| `.lead` | Larger intro line above a column block. |
| `.meta` | Muted small note, often at the bottom of a slide. |
| `.axis-labels` + `.axis-bar` | A labelled gradient line for a spectrum / scale. |
| `.shot-wrap` + `.shot` | Framed screenshot (rounded corners, border, shadow). |
| `.hl` | Mint marker behind a word, also inside headings. |
| `.pill` (`.mint`, `.dark`) + `.pills` | Chunky label with an ink border and hard shadow; `.pills` lines several up. |
| `.card` (`.mint`) | Chunky white card, the bold counterpart to `.box`. |
| `.ink` | Dark card; `**bold**` turns mint inside. |
| `.quote` + `.src` | Big statement in Yazio Sans with a small source line. |
| `.stats` | Row of big numbers: `<div><b>18 $</b><span>label</span></div>` per number. |
| `.steps` + `.n` | Numbered rows for takeaways; add `v-click` to reveal one by one. |
| `.timeline` + `.ev` | Horizontal timeline; each `.ev` has `.when`, `.who`, `.what`. |
| `.flow` + `.flow-node` / `.flow-end` / `.flow-out` | Flowchart: questions in a row, outcomes below, `<FlowArrow>` in between. See the flowchart demo slide. |
| `.bars` | Horizontal bars, one row per option: `<div style="--p:0.94"><span>Yes</span><i></i><b>94%</b></div>`; `.win` = mint. |
| `.zones` + `.zones-axis` | A scale split into colored zones (`.red`, `.yellow`, `.mint`, widths via `--zones`), labels placed with `--at`. |
| `.rows` | A friendlier table: column widths via `--cols`, `.hd` header, `.mint` highlighted row, `.num` big number. |
| `.pile` | Loose pile of tilted chips (`<span>`s, `.mint` for highlights), like a brainstorm board. |
| `.mascot` | Yettie image with a soft floor shadow; set the height in `rem`. |
| `.code-sm` / `.code-md` | Wrap a code block to shrink it (real JSON, two panels side by side). |

## Components

Vue components in `components/` work in any slide without importing:

| Component | What it does |
|---|---|
| `<Ic name="right" />` | Inline icon that sits centered in text and buttons: `left`, `right`, `down`, `play`, `again`, `stop`. Text glyphs like → or ▶ sit off-center in Yazio Sans. |
| `<FlowArrow label="yes" />` / `<FlowArrow down label="no" />` | Labelled arrow for `.flow` charts, right or down. |
| `<QrCode url="…" title="…" />` | QR code card for any link; `sub="url"` (default) shows the short URL, `:bare="true"` only the code. |
| `<HandCount id="q1" :options="['Yes','No']" />` | Count raised hands by clicking; synced between presenter view and main window. |
| `<SlideVideo :src="'/video/demo.mp4'" />` | Muted video that starts from the beginning when its slide opens and pauses when you leave. A plain `autoplay` doesn't work, because Slidev mounts neighbouring slides in advance. |

## Interactive components and the presenter view

Slidev syncs slides and clicks between the presenter view and the main window, but **not** the state inside your own Vue components. A demo button clicked in the presenter view only runs there; the audience sees nothing. For anything a click changes, use `useSynced` from `composables/useSynced.ts` instead of `ref()`:

```ts
import { useSynced } from '../composables/useSynced'
const state = useSynced('my-demo', { step: 0, result: null })
```

It syncs every window of the same browser (presenter view in one, main view in the other). For API calls or timers, run the work only in the window that was clicked and write the result into the synced state. `HandCount.vue` is a small example to copy.

## Speaker notes

Notes go in `<!-- … -->` under each slide. What worked well in practice: a time budget on the first line (`⏱ 1:00`), short bullets instead of sentences, and `**[click]**` where the next reveal or demo click happens.

## Yettie

The mascot lives in `public/yettie/`: `phone.png` (title, voting), `heart.png` (thanks), `sitting-sad.svg` (when something went wrong). Use `<img class="mascot" :src="'/yettie/heart.png'" />`.

## Fonts

Headings use **Yazio Sans** (loaded from Yazio's CDN, Bold only), body text uses Noto Sans, like yazio.com. Without internet the headings fall back to Noto Sans.

## Images

Put files in `public/` and reference them with a **dynamic binding**:

```html
<img class="shot" :src="'/my-screenshot.png'" alt="..." />
```

Use `:src="'/x.png'"`, not `src="/x.png"`. A static `src` trips Slidev's import guard and breaks the slide. Also keep image height in `rem` (the theme caps `.shot` at `22rem`); `vh` over-sizes because Slidev scales the slide canvas.

## Customizing the brand

- Colors live as CSS variables in `:root` at the top of `styles/index.css`.
- The header logo and badge are in `global-top.vue`. Change the badge text (or delete the `.yz-badge` div) there.
- The body font is set in the frontmatter at the top of `slides.md`; the heading font is `--yz-display` in `styles/index.css`.

Built with Slidev (Vue 3 + Vite + UnoCSS).
