# Set up your own YAZIO deck with Claude Code

You don't need to know Slidev, Node, or git, and you don't need to install anything beforehand except Claude Code itself. The prompt below tells Claude Code to install whatever is missing (including Node.js) and set everything up for you.

1. Install **Claude Code** (see the Lunch & Learn post) and open it in the folder where you want your presentation to live. Turning on **Auto mode** lets it run the setup without stopping to ask at every step.
2. Copy **everything in the grey box below** and paste it as your first message.
3. It installs what's needed, sets everything up, then tells you how to open your slides and what to do next.

---

```
I want to build a presentation using the YAZIO Slidev theme. I'm not a developer, so please
handle the entire setup yourself, including installing any tools that are missing, and don't
ask me to run terminal commands. Explain each step briefly in plain language as you go.

Do this:

1. Make sure the tools this needs are installed, and install anything that's missing:
   - Node.js (it comes with npm). Check with `node -v` and `npm -v`. If either fails, install the
     current LTS version:
       * macOS: use Homebrew (`brew install node`). If Homebrew isn't installed, install it first,
         or use the official installer from nodejs.org.
       * Windows: use winget (`winget install OpenJS.NodeJS.LTS`).
       * Linux: use the system package manager (e.g. `sudo apt install nodejs npm`) or nvm.
     After installing, open a fresh shell if needed and confirm `node -v` and `npm -v` both work
     before moving on.
   - git is optional. If it's not installed, skip it and use the ZIP download in step 2 instead.

2. Create a folder called "my-presentation" here and put the theme inside it by cloning
   https://github.com/PatrickBauer/yazio-slidev-theme
   (If git isn't available, download that repo as a ZIP from the same URL and unzip it here.)

3. Run `npm install` inside the folder.

4. Start the dev server with `npm run dev`.

5. Once it's running, give me a short, friendly overview that includes:
   - The exact local link where I can see my slides (for example http://localhost:3030), and that
     they update live as they change.
   - That you can export the deck to a PDF for me any time I ask (`npm run export`) so I can share it.
   - That from here I have two easy options: tell you what to put on the slides and you'll build them
     for me, or ask you to explain how the whole thing works so I can edit it myself.

Keep the YAZIO theme (the styles and the logo header) exactly as-is unless I ask to change it.
If anything fails along the way, tell me plainly what happened and what you'll try next, rather
than asking me to fix it. After step 5, stop and wait for me to tell you what I'd like to do next.
```

---

That's it. From there, either describe your presentation and let Claude Code build it, or ask it to walk you through how Slidev and the theme work.
