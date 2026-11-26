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
class: title
---

<div>
  <div class="kicker">Team · Session 01</div>
  <h1>A title with<br><span class="hl">a highlight</span></h1>
  <p class="subtitle">class: title, copy on the left,<br>a Yettie on the right</p>
  <div class="pills">
    <span class="pill dark">Thu, Nov 26</span>
    <span class="pill">Your Name</span>
  </div>
</div>

<img class="mascot" :src="'/yettie/phone.png'" alt="Yettie on a phone" />

<!-- class: title is the bolder title slide. .kicker = dark pill on top, .hl in the h1 marks the key words, .subtitle and .pills below. Swap the image for any file in public/yettie/. -->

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
layout: default
class: vcenter
---

## Bars and zones

<div class="cols-2" style="align-items:center">
<div class="bars">
  <div class="win" style="--p:0.94"><span>Yes</span><i></i><b>94%</b></div>
  <div style="--p:0.04"><span>No</span><i></i><b>4%</b></div>
  <div style="--p:0.02"><span>Maybe</span><i></i><b>2%</b></div>
</div>
<div>
  <div class="zones" style="--zones: 30fr 60fr 10fr">
    <div class="red">ignore</div>
    <div class="yellow">a human checks</div>
    <div class="mint">automatic</div>
  </div>
  <div class="zones-axis"><span style="--at:0%">0.0</span><span style="--at:30%">0.3</span><span style="--at:90%">0.9</span><span style="--at:100%">1.0</span></div>
</div>
</div>

<!-- .bars: one row per option, --p from 0 to 1, .win makes the bar mint. Wider labels: style="--bars-label: 12rem" on .bars. .zones: widths via --zones, colors .red / .yellow / .mint; .zones-axis puts labels at --at. -->

---
layout: default
class: vcenter
---

## Comparison rows

<div class="rows" style="--cols: 14rem 6rem 6rem 1fr">
  <div class="hd"><span>Option</span><span>speed</span><span>cost</span><span>note</span></div>
  <div><b>Big model</b><span class="num">1×</span><span class="num">1×</span><small>the baseline</small></div>
  <div class="mint"><b>Small model</b><span class="num">9×</span><span class="num">80×</span><small>the one we picked</small></div>
  <div><b>Own model</b><span class="num">20×</span><span class="num">200×</span><small>needs training data</small></div>
</div>

<!-- .rows: a friendlier table. Column widths via --cols, .hd = header row, .mint highlights a row, .num = big number, small = muted note. -->

---
layout: default
class: vcenter
---

<div class="pile">
  <span>Is this review a bug report?</span>
  <span>Which team owns this ticket?</span>
  <span class="mint">Barcode or plate photo?</span>
  <span>How urgent is this mail?</span>
  <span>Is the user angry?</span>
  <span>Is this a refund request?</span>
  <span>Which language is this?</span>
  <span class="mint">Spam or real feedback?</span>
  <span>Breakfast, lunch or dinner?</span>
</div>

<!-- .pile: a loose pile of tilted chips, good for "so many questions" or a brainstorm. Tilts repeat every 5 chips; .mint highlights a few. A slide without a title works well here. -->

---
layout: default
class: vcenter
---

## QR codes and a live hand count

<div class="cols-2" style="align-items:center">
<div>

<QrCode url="https://github.com/PatrickBauer/yazio-slidev-theme" title="This theme on GitHub" />

<div class="meta" style="margin-top:1.2rem">Any URL works: a survey, a doc, a repo.</div>

</div>
<div>

<HandCount id="demo" :options="['Yes', 'No', 'Not sure']" />

</div>
</div>

<!-- <QrCode url="…" title="…" /> renders a QR code card (sub="url" shows the short URL, :bare="true" only the code). <HandCount> counts raised hands per click and stays in sync between presenter view and main window, see composables/useSynced.ts. -->

---
layout: default
class: vcenter
---

## A flowchart

<div class="flow" style="margin-top:1rem">
  <div class="flow-node">Is the answer a fixed list?</div>
  <FlowArrow label="yes" />
  <div class="flow-node">Does it need math or lookups?</div>
  <FlowArrow label="no" />
  <div class="flow-node">Lots of labels and it really matters?</div>
  <FlowArrow label="no" />
  <div class="flow-end">Do it ✓</div>

  <FlowArrow down label="no" />
  <div></div>
  <FlowArrow down label="yes" />
  <div></div>
  <FlowArrow down label="yes" />
  <div></div>
  <div></div>

  <div class="flow-out warn">Option A<small>a short reason</small></div>
  <div></div>
  <div class="flow-out">Option B<small>a short reason</small></div>
  <div></div>
  <div class="flow-out mint">Option C<small>a short reason</small></div>
  <div></div>
  <div></div>
</div>

<!-- .flow is a grid: row 1 = .flow-node boxes with <FlowArrow label="…" /> between them and a mint .flow-end; row 2 = <FlowArrow down /> under each node (empty <div></div> elsewhere); row 3 = .flow-out results (.warn = red, .mint = mint outline). For 3 boxes set style="--flow-cols: 1fr 3.2rem 1fr 3.2rem 1fr". -->

---
layout: default
class: vcenter
---

## Yettie, our mascot

<div class="cols-3" style="align-items:end; justify-items:center">
<img class="mascot" style="height:13rem" :src="'/yettie/phone.png'" alt="Yettie on a phone" />
<img class="mascot" style="height:13rem" :src="'/yettie/heart.png'" alt="Yettie hugging a heart" />
<img class="mascot" style="height:13rem" :src="'/yettie/sitting-sad.svg'" alt="Yettie sitting, sad" />
</div>

<div class="cols-3 meta" style="text-align:center; margin-top:1rem">
<span>/yettie/phone.png</span><span>/yettie/heart.png</span><span>/yettie/sitting-sad.svg</span>
</div>

<!-- Yettie images live in public/yettie/. Use <img class="mascot" :src="'/yettie/heart.png'" />, set the height in rem. phone = title/voting, heart = thanks, sitting-sad = when something went wrong. -->

---
layout: default
class: title
---

<div>
  <h1>Thank <span class="hl">you</span></h1>
  <p class="subtitle">Now edit slides.md and make it yours.<br>See README.md for the full class reference.</p>
</div>

<img class="mascot" :src="'/yettie/heart.png'" alt="Yettie hugging a big heart" />

<!-- Closing slide: class: title with the heart Yettie. -->
