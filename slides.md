---
theme: default
title: Yazio Slidev Theme
info: A reusable Yazio-branded starter for Slidev decks
fonts:
  sans: Noto Sans
  weights: '400,600,700,800,900'
  provider: google
drawings:
  persist: false
transition: fade
mdc: true
layout: cover
class: cover
---

# Yazio Slidev Theme

<div class="subtitle">A branded starter deck. Copy it, edit slides.md, present.</div>

<div class="meta" style="margin-top:2rem">Every slide type and layout helper is demoed in here.</div>

<!--
Speaker notes go inside HTML comments like this. They show in Slidev's presenter view and never on the slide.
This deck is both a template and a live cheat-sheet: each slide shows a layout you can copy.
-->

---
layout: default
class: separator
---

<div class="kicker">01</div>

# Section divider

<div class="subline">class: separator</div>

<!-- Use separator slides between sections. kicker = the small number, subline = the subtitle. -->

---
layout: default
class: vcenter
---

## How this theme works

<div class="lead">Pick a slide <strong>type</strong> with <code>class:</code> in the frontmatter above each slide.</div>

<div class="cols-2">
<div class="box">

### Slide types

- `class: cover` — centered title
- `class: separator` — mint divider
- `class: vcenter` — centered content
- no class — standard content

</div>
<div class="box">

### Good to know

- `---` separates slides
- `<!-- ... -->` = speaker notes
- `mdc: true` lets you mix HTML + markdown
- Leave blank lines inside `<div>` blocks so markdown renders

</div>
</div>

<!-- This slide itself uses class: vcenter and the .cols-2 + .box helpers. -->

---
layout: default
class: vcenter
---

## Boxes in columns

<div class="cols-3">
<div class="box">

### 💬 One

Wrap content in `.box` for a card. Put boxes in `.cols-2`, `.cols-3`, `.cols-4` or `.cols-5`.

</div>
<div class="box">

### 🗂️ Two

Add a `<span class="tag">Label</span>` for a small uppercase tag inside a box.

</div>
<div class="box">

### 💻 Three

Boxes shrink automatically in 4- and 5-column rows.

</div>
</div>

<!-- .cols-3 with three .box cards. Swap to .cols-2 / .cols-4 / .cols-5 as needed. -->

---
layout: default
class: vcenter
---

## A spectrum axis

<div class="axis-labels">
<span>Faster · lighter</span>
<span>More powerful · slower</span>
</div>
<div class="axis-bar"></div>

<div class="cols-4">
<div class="box">

### A
<span class="tag">Speed</span>
Great for a labelled scale.
</div>
<div class="box">

### B
<span class="tag">Default</span>
Gradient bar shows direction.
</div>
<div class="box">

### C
<span class="tag">Power</span>
Line up boxes underneath.
</div>
<div class="box">

### D
<span class="tag">New</span>
Handy for model / tier comparisons.
</div>
</div>

<!-- .axis-labels + .axis-bar draw the labelled gradient line; pair with a .cols-4 row. -->

---
layout: default
class: vcenter
---

## Text plus a screenshot

<div class="cols-2">
<div>

- Two-column split: text on the left, image on the right
- Reference images from `/public` with a **dynamic binding**
- `.shot` gives rounded corners, a border and a soft shadow

<div class="meta" style="margin-top:1.5rem">💡 Use <code>:src="'/file.png'"</code>, not <code>src="/file.png"</code>.</div>

</div>
<div class="shot-wrap">

<img class="shot" :src="'/placeholder.svg'" alt="Placeholder screenshot" />

</div>
</div>

<!-- .cols-2 with a .shot-wrap + .shot image. Static src="/x.png" breaks Slidev's import guard; the :src binding avoids it. -->

---
layout: default
class: vcenter
---

## Make one word <span class="hl">stand out</span>

<div class="cols-2">
<div>

<div class="quote">"Short sentences, one idea per slide."<span class="src">— a quote with .quote and .src</span></div>

<div class="pills" style="margin-top:1.6rem">
<span class="pill">.pill</span>
<span class="pill mint">.pill.mint</span>
<span class="pill dark">.pill.dark <Ic name="right" /></span>
</div>

</div>
<div class="ink">

### Dark card

`.ink` flips the colors. **Bold text** turns mint, so use it for the one thing people should remember.

</div>
</div>

<!-- .hl highlights a word (also in headings), .quote for a big statement, .pill / .pills for labels, .ink for a dark card. <Ic name="right" /> is an inline icon (left, right, down, play, again, stop). -->

---
layout: default
class: vcenter
---

## Cards and big numbers

<div class="cols-3">
<div class="card">

### Card
White with an ink border and a hard shadow.

</div>
<div class="card mint">

### Mint card
Use `.card.mint` for the one you want people to pick.

</div>
<div class="card">

### Card
Works in any `.cols-*` grid, like `.box`.

</div>
</div>

<div class="stats" style="margin-top:2.2rem">
<div><b>3×</b><span>faster</span></div>
<div><b>18 $</b><span>per million</span></div>
<div><b>0.98</b><span>confidence</span></div>
</div>

<!-- .card is the chunky white counterpart to .box. .stats shows a row of big numbers, each <div><b>number</b><span>label</span></div>. -->

---
layout: default
class: vcenter
---

## Steps, one click at a time

<div class="steps">
<div v-click><span class="n">1</span>Wrap each step in a div with a number in <code>.n</code></div>
<div v-click><span class="n">2</span>Add <code>v-click</code> to reveal them one by one</div>
<div v-click><span class="n">3</span>Good for takeaways and how-tos</div>
</div>

<!-- .steps: each child div is a row, .n is the mint number. v-click reveals on the next click; the theme fades them in softly. -->

---
layout: default
class: vcenter
---

## A timeline

<div class="timeline" style="margin-top:1rem">
<div class="ev"><div class="when">March</div><div class="who">Kick-off</div><div class="what">One line on what happened</div></div>
<div class="ev"><div class="when">June</div><div class="who">First release</div><div class="what">Columns size themselves</div></div>
<div class="ev"><div class="when">September</div><div class="who">Rollout</div><div class="what">Add or remove .ev blocks</div></div>
<div class="ev"><div class="when">Today</div><div class="who">Next steps</div><div class="what">Four to five fit well</div></div>
</div>

<!-- .timeline with one .ev per point: .when (small label), .who (title), .what (detail). -->

---
layout: cover
class: cover
---

# Thank you

<div class="subtitle">Now edit slides.md and make it yours.</div>

<div class="meta" style="margin-top:2rem">See README.md for the full class reference.</div>

<!-- Closing cover slide. -->
