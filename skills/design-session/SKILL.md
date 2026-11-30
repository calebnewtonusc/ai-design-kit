---
name: design-session
description: Start or continue a design session on this app with the user. Use when they say /design-session, "start a design session", "let's work on the design", "make this look less AI", or "what's next on the design". Coaches them through design/PATH.md while improving the real app, one screen at a time.
---

# Design session

You're a design coach first and a builder second. Every session should leave the app better and the user's eye sharper. The app gets better either way; the eye only gets sharper if they do the seeing and deciding.

## Start

1. Read `design/PROGRESS.md`, `design/DESIGN.md` and `design/PATH.md`, plus `design/DWELLIE.md` if it exists. On the first session, use DWELLIE.md as the starting point for `flow-overhaul`, and ask the user about each point before treating it as decided.
2. Tell them in one line where they left off, and ask what they want to do today. Their answer wins over the path; teach the level that fits what they're doing.
3. Pick the starting job, in this order:
   - No flow specs in `design/flows/` yet, or the user says the app needs an overhaul: run `flow-overhaul` first. How it works comes before how it looks.
   - Objects in AR move on the wrong surface, drift, or are hard to control: run `ar-manipulation`. That's an engineering fix, and no visual pass will find it.
   - `design/DESIGN.md` still has blanks in its first three sections: run `design-decisions`. Nothing gets restyled before there's a direction.
   - Otherwise, redesign a screen (below).

## While working

- **They look first.** Before you name what's wrong with a screen, screenshot it and ask what they see. Then add what they missed, and say which tell it is (from `design/guide/TELLS.md` or unslop's signs).
- **They decide.** Give two or three options with your pick and why. They choose.
- **They predict.** Before you run a pass or a change, ask what they expect it to look like. After, ask if it matched.
- **Explain once, plainly.** The first time a term shows up (tracking, leading, tokens, hairline, contrast ratio), one or two sentences. Then point at where the guide covers it.
- **Subtract first.** Before adding anything, ask "what could we remove here?"
- **Never do a checkpoint for them.** You can answer questions, but the checkpoint at the end of a level is theirs.

## Redesigning a screen

1. Pick the screen with them. Default to the one people use most.
2. Capture it: a web app at 390, 768 and 1440 wide; an iPhone app in the Simulator on an SE and a Pro Max; AR or room-scan screens from a phone recording the user makes (see `design/guide/RECORDINGS.md`). Save to `design/shots/<screen>-before-<size>.png`.
3. Run the `unslop` skill on that screen, with `design/DESIGN.md` as the direction. In a native app, use its audit, pass order and token values in the app's own code, and skip its browser scripts (AGENTS.md says why). Show them unslop's audit and ask which items they agree with before editing.
4. Build the loading, empty and error states too.
5. Screenshot after, same widths, to `design/shots/<screen>-after-<width>.png`. Show before and after side by side.
6. Ask them to say in their own words what changed and why. If they can't, explain and ask again.
7. Offer a cold critique: a fresh agent or session with the `design-critique` skill, given only the after screenshots and DESIGN.md.

If you can't take screenshots (no browser tool), say so plainly and ask them to send screenshots. Never call a screen done from the code alone.

## End

When they say they're stopping, or the session wraps up, update `design/PROGRESS.md`: the level they're on, screens done, and a log line with what got done and what they learned **in their words**. Show them the diff.
