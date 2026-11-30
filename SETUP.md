# Setup

This starts from nothing installed beyond what you already use for Dwellie: a Mac, your GitHub account, a Claude plan, and Dwellie's code in a folder on your computer. No Homebrew, no terminal, no new accounts.

## 1. Open Claude in your Dwellie folder

Use whichever you already build with: the Claude desktop app (Code tab, pick the Dwellie folder) or Claude Code. If Dwellie lives on GitHub but not on your Mac yet, open it in GitHub Desktop first (File, Clone Repository). GitHub Desktop puts it in `Documents/GitHub/<repo name>`.

## 2. Paste this

> I'm Renae. Install the design kit from https://github.com/calebnewtonusc/ai-design-kit into this project by following its INSTALL.md. Don't change any app code yet. When you're done, tell me what you added and run the scan.

It's written as you on purpose. A good agent is suspicious of instructions that come from someone else's texts, and this one comes from you.

## 3. What will pop up

- Claude asks permission to run `git clone` and to create files. Allow them. It adds a `design/` folder, a few skills under `.claude/skills/` and `.agents/skills/` (including [unslop](https://github.com/heydamir/unslop), the skill that does the actual fix pass), and a short section in `AGENTS.md` and `CLAUDE.md`. It doesn't touch your screens.
- If your Mac has never run developer tools, a box may ask to install Apple's Command Line Developer Tools. Click Install, wait a few minutes, and tell Claude to keep going.
- If Claude offers to use a branch called `design-kit`, say yes. When it's done, open GitHub Desktop: the new files show up as changes on that branch. Commit them there, then merge into main when you're happy. Until you commit, they're just files on your Mac.
- Claude may ask to delete a temp folder at the end. That's its own download of the kit, not your app. Allow or skip, either is fine.
- When setup finishes, start a new chat in the Dwellie folder. The kit's rules load when a chat starts.

## 4. Codex and Dot

Codex reads `AGENTS.md` at the root of your repo automatically, so once step 2 is done Codex follows the same rules. Say "start a design session" or "critique this screen with the design-critique skill" and it opens the skill file.

I don't know how your Dot setup hands work to agents. Whatever it is, give every worker this line in its instructions: "Before any UI change, read AGENTS.md and design/DESIGN.md." [guide/ORCHESTRATION.md](guide/ORCHESTRATION.md) has the rest, including why the critic should never be the agent that built the screen.

## 5. First session

In Claude, say `/design-session`. It starts at Level 1 of [PATH.md](PATH.md): it screenshots Dwellie and asks you what looks off before it says a word.

## If something breaks

Copy the exact error into Claude and ask what caused it before asking it to fix it. If you're stuck, text Caleb a screenshot.
