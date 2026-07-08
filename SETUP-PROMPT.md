# Set up your own YAZIO deck with Claude Code

You don't need to know Slidev, Node, or git. Just:

1. Install **Claude Code** (see the Lunch & Learn post) and open it in a folder where you want your presentation to live.
2. Copy **everything in the grey box below** and paste it as your first message to Claude Code.
3. Follow along. It sets everything up, opens the slides in your browser, and explains how it works.

---

```
I want to build a presentation using the YAZIO Slidev theme. I'm not a developer, so please
handle the setup and explain each step in plain language as you go.

Please do the following:

1. Clone the theme repo into a new folder here:
   https://github.com/PLACEHOLDER_OWNER/yazio-slidev-theme
   (If git isn't available, download it as a ZIP from that URL instead and unzip it.)

2. Enter the folder and install dependencies with `npm install`.

3. Start the dev server (`npm run dev`) and open the presentation in my browser so I can see it live.
   The demo slides.md already shows every layout, so I have examples to copy.

4. Give me a short, friendly explanation of how this works:
   - that I write my slides in `slides.md`, and it hot-reloads as I save
   - how `---` separates slides and how `class:` picks a slide type (cover, separator, vcenter)
   - the layout helpers I'll actually use: `.cols-2/3/4`, `.box`, `.lead`, `.meta`, and `.shot` for screenshots
   - where the YAZIO branding lives (`styles/index.css` and `global-top.vue`) and confirm it's already applied
   - how to add an image: drop it in `public/` and reference it with `:src="'/file.png'"`

5. Then ask me what my presentation is about, and help me replace the demo slides with my own
   content while keeping the YAZIO theme intact.

Please keep the YAZIO theme (the styles and the logo header) exactly as-is unless I ask to change it.
When you're done with steps 1-4, stop and wait for me before writing my slides.
```

---

**Tips**
- When you're happy with the deck, ask Claude Code to export a PDF (`npm run export`) so you can share it on Slack.
- Want the confidential-style badge back, or a different label? Ask Claude Code to change the badge text in `global-top.vue`.
- Stuck? Just describe what you want in plain words. That's the whole point.
