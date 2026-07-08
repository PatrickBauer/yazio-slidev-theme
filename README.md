# YAZIO Slidev Theme

A reusable, YAZIO-branded starter for [Slidev](https://sli.dev) decks. Clone it, edit `slides.md`, and you have an on-brand presentation in minutes. `slides.md` doubles as a live cheat-sheet: every slide type and layout helper is demoed inside it.

Not sure how any of this works? Paste the prompt in [SETUP-PROMPT.md](SETUP-PROMPT.md) into Claude Code and it will set everything up and walk you through it.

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
| `styles/index.css` | The YAZIO theme: brand colors, slide types, layout helpers. |
| `global-top.vue` | Logo + badge shown on every slide. Edit the badge text here. |
| `public/` | Images for slides (referenced as `/name.ext`). |
| `SETUP-PROMPT.md` | Copy-paste prompt so Claude Code sets this up for you. |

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

## Images

Put files in `public/` and reference them with a **dynamic binding**:

```html
<img class="shot" :src="'/my-screenshot.png'" alt="..." />
```

Use `:src="'/x.png'"`, not `src="/x.png"`. A static `src` trips Slidev's import guard and breaks the slide. Also keep image height in `rem` (the theme caps `.shot` at `22rem`); `vh` over-sizes because Slidev scales the slide canvas.

## Customizing the brand

- Colors live as CSS variables in `:root` at the top of `styles/index.css`.
- The header logo and badge are in `global-top.vue`. Change the badge text (or delete the `.yz-badge` div) there.
- Fonts are set in the frontmatter at the top of `slides.md`.

Built with Slidev (Vue 3 + Vite + UnoCSS).
