# Running several agents on design

More agents make slop faster unless they share decisions and someone independent checks them. Four rules.

## 0. Questions come back to you, not to another model

If ChatGPT writes prompts for Dot and Dot drives Claude, every layer is a chance for a model to fill a gap with a guess. The worst version: Claude asks "should posters stay level or tilt?", and the model above it answers, because it's trying to be helpful. That answer is an assumption, and every agent after it builds on it.

So: tell every layer, in its instructions, "When a question is for the product owner, stop and show it to Renae word for word. Never answer it yourself." Answer the question rounds yourself, by voice dictation if typing is slow. Your answers go into `design/FLOWS.md` and `design/DESIGN.md`, and every agent reads those, so you answer each question once.

Also keep the chain short for design work. The prompt that reaches Claude after two rewrites has lost what you meant. For an overhaul, talk to Claude directly in the Dwellie folder and let the orchestrator run the mechanical work afterward.

## 1. One file of decisions, read by everyone

`design/DESIGN.md` is the only place design decisions live. `AGENTS.md` tells every agent to read it first, and `CLAUDE.md` points at `AGENTS.md`, so Claude, Codex and anything your orchestrator spawns follow the same rules. When an agent hits a decision that isn't in the file, it asks you and writes your answer in, instead of inventing one.

If your orchestrator writes its own prompt for each worker, make the first line of that prompt: "Before any UI change, read AGENTS.md and design/DESIGN.md."

## 2. Split by screen, not by layer

Give each builder one screen, end to end: layout, copy, states, motion. Don't give one agent "colors" and another "spacing" across the app. They'll fight, and nobody owns how the screen feels.

Two builders never edit the same file at once. If two screens share a component, one agent owns the component and the other waits.

## 3. The critic built nothing

The agent that built a screen thinks it's good, because it remembers what it meant. A critic needs to see only what a user sees.

Give the critic:

- Screenshots on a small and a large iPhone (or 390 and 1440 for a web app), phone recordings for AR, plus the loading, empty and error states.
- `design/DESIGN.md`.
- The `design-critique` skill.

Don't give it the builder's reasoning, the diff, or "I think this looks good, check it". An agent handed a conclusion tends to confirm it.

Then you read the critique and decide which findings are right. That part is yours.

## Which agent for what

A starting split; change it once you see how each does on Dwellie:

- **Claude** for the design-decisions interview and for critique: it's good at asking one question at a time and at saying what's wrong in words.
- **Codex** for the mechanical passes across many files (spacing to the 4px grid, swapping every emoji for an icon) once the direction is set.
- **The orchestrator** to run one builder per screen in parallel and a critic after each, and to keep `design/PROGRESS.md` current.

Whichever one says "done", look at the screenshots yourself before you believe it.
