# Set up your own YAZIO deck with Claude Code

You don't need to know Slidev, Node, or git. Just:

1. Install **Claude Code** (see the Lunch & Learn post) and open it in the folder where you want your presentation to live. Turning on **Auto mode** lets it run the setup without stopping to ask at every step.
2. Copy **everything in the grey box below** and paste it as your first message.
3. It sets everything up, then tells you how to open your slides and what to do next.

---

```
I want to build a presentation using the YAZIO Slidev theme. I'm not a developer, so please
handle the whole setup yourself and don't ask me to run any commands.

Do this:

1. Create a folder called "my-presentation" here and set the theme up inside it by cloning
   https://github.com/PatrickBauer/yazio-slidev-theme
   (If git isn't available, download that repo as a ZIP and unzip it into the folder instead.)

2. Run `npm install` inside the folder.

3. Start the dev server with `npm run dev`.

4. Once it's running, give me a short, friendly overview that includes:
   - The exact local link where I can see my slides (for example http://localhost:3030), and a note
     that they update live as they change.
   - That you can export the deck to a PDF for me any time I ask (via `npm run export`), so I can
     share it on Slack.
   - That from here I have two easy options: I can just tell you what to put on the slides and you'll
     build them for me, or I can ask you to explain how the whole thing works so I can edit it myself.

Keep the YAZIO theme (the styles and the logo header) exactly as-is unless I ask to change it.
After step 4, stop and wait for me to tell you what I'd like to do next.
```

---

That's it. From there, either describe your presentation and let Claude Code build it, or ask it to walk you through how Slidev and the theme work.
