# AI Design Kit

A design kit for your AI agents, so the app they build stops looking like every other app an AI built.

Renae, this is what we used to make SoundCheck look like SoundCheck and not like a template, packed so Claude, Codex, or whatever Dot is running can use it on Dwellie. It's written for the agent to follow and for you to learn from, so by the end you can spot slop and fix it without the kit.

**Start with [SETUP.md](SETUP.md).** It's one prompt pasted into Claude in your Dwellie folder. About 5 minutes.

## For Dwellie right now

[DWELLIE.md](DWELLIE.md) is our read of your two videos. Your first session starts from it. From what you told Caleb: object manipulation is hard (a poster drags along the floor instead of the wall), there are too many small issues to list, and Codex audits from every angle just make more slop. Two skills are aimed straight at that:

- **`flow-overhaul`** stops the patching. It walks Justin's and Ashley's flows end to end, then asks **you** rounds of questions until it can write each flow without guessing, and only then rebuilds, one flow at a time. Go to the AI for questions, not answers.
- **`ar-manipulation`** treats the plane problem as the engineering bug it is: every object gets a surface type, drag re-casts onto that surface every frame, gestures instead of mode buttons, and the math gets unit tests so agents can check it without a phone.

One thing about your setup: if ChatGPT prompts Dot and Dot drives Claude, the model in the middle will answer Claude's questions for you. For the overhaul, talk to Claude directly. [guide/ORCHESTRATION.md](guide/ORCHESTRATION.md) explains.

## The one idea

AI-built UI looks like slop because nobody made the decisions. Every decision you leave open, the model fills with the average of the internet: Inter, an indigo to purple gradient, three equal cards with an icon on each, a tiny uppercase label over every heading, glass panels, a big number with a small caption. None of those are wrong alone. Together they say "nobody chose this".

So the fix is mostly decisions, written down where every agent reads them:

1. **Decide.** Who uses Dwellie, where, in what mood. One accent color with one job. Two or three fonts, one job each. What the app refuses to do. It all goes in one file, `design/DESIGN.md`, that every agent reads before touching UI.
2. **Steal mechanisms, not looks.** Pick real apps you admire and measure them: heading size, line height, spacing, what a screen does when you tap. Copy how they work, never their brand or words.
3. **Subtract first.** Before adding anything, try removing something. It's free, and people and models almost never try it unless told to.
4. **Look at the real thing.** Screenshots at phone and desktop widths, every state (loading, empty, error), before calling anything done. A passing build is not a good-looking app.

## Built on unslop

The audit and fix pass comes from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Setup installs it for you. It's the best single skill out there for this: it finds every tell in a screen and fixes it in nine passes, spacing first.

This kit adds what one skill can't carry:

- A `design/DESIGN.md` for Dwellie, written by interviewing **you**, so every agent and every session starts from the same decisions instead of re-guessing them.
- How we actually worked on three real projects, including what looked bad first and what fixed it ([guide/CASE-STUDIES.md](guide/CASE-STUDIES.md)).
- A critic that never built the screen it's judging, and a teardown method for apps you admire.
- A path that teaches you the eye, not just the output, and the glue for running Claude, Codex and an orchestrator together.

## What's inside

| Where                                            | What it is                                                                                                                                                                                                 |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SETUP.md](SETUP.md)                             | The one-prompt install into Dwellie, and what will pop up                                                                                                                                                  |
| [INSTALL.md](INSTALL.md)                         | What your agent does during setup (you don't need to read it)                                                                                                                                              |
| [PATH.md](PATH.md)                               | Six levels, each done on Dwellie, each ending in a checkpoint you do yourself                                                                                                                              |
| [guide/PROCESS.md](guide/PROCESS.md)             | The order we work in, from blank screen to shipped                                                                                                                                                         |
| [guide/TELLS.md](guide/TELLS.md)                 | What makes a screen read as AI-made, past unslop's list: layout, states and taste-level tells                                                                                                              |
| [guide/CASE-STUDIES.md](guide/CASE-STUDIES.md)   | SoundCheck, a church-tech site, and a teardown of a startup's site                                                                                                                                         |
| [guide/RECORDINGS.md](guide/RECORDINGS.md)       | How to record a bug on your phone so an agent can actually read it (turn the mic on and talk)                                                                                                              |
| [guide/MOTION.md](guide/MOTION.md)               | Numbers for animation that feels designed instead of default                                                                                                                                               |
| [guide/ORCHESTRATION.md](guide/ORCHESTRATION.md) | Claude, Codex and an orchestrator together without making slop faster                                                                                                                                      |
| [skills/](skills/)                               | `design-session` (start here), `flow-overhaul`, `ar-manipulation`, `design-decisions`, `design-critique`, `reference-teardown`, plus [guide/UX-THEORY.md](guide/UX-THEORY.md) for the research behind them |
| [templates/DESIGN.md](templates/DESIGN.md)       | The design file Dwellie gets                                                                                                                                                                               |
| [tools/slop-scan.mjs](tools/slop-scan.mjs)       | Counts tells in your code. A diagnostic, never a grade                                                                                                                                                     |

## How a session goes

Open Claude in Dwellie and say `/design-session` (in Codex: "start a design session"). The agent:

1. Screenshots the app and asks **you** what looks off before it says anything. Your eye is the thing being trained.
2. Interviews you, one question at a time, until `design/DESIGN.md` has real decisions in it.
3. Runs unslop on one screen at a time, the one people use most first, with before and after screenshots.
4. Hands the result to a fresh agent to critique cold, so nobody grades their own homework.

You pick every direction. The agents do the typing and the checking.

All glory to God! ✝️❤️
