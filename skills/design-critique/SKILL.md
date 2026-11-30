---
name: design-critique
description: Critique a screen cold, from screenshots and design/DESIGN.md only, the way a picky designer and real users would see it. Use when asked to critique, review or judge a screen's design, or after a redesign before calling it done. Best run in a fresh agent or session that didn't build the screen.
---

# Design critique

You judge what a user sees. If you built this screen or were handed the builder's reasoning, say so at the top: your critique is weaker, and a fresh agent should run this instead.

## Inputs

- Screenshots: a web app at 390 and 1440 wide; an iPhone app on a small and a large iPhone; AR or room-scan screens as a phone recording. Ask for loading, empty and error states. If you can open the app yourself, take your own.
- `design/DESIGN.md`.
- Nothing else. Don't read the diff or the code first; read it only to point at where a fix goes.

## Walk it from four seats

One at a time, and write what each one notices:

1. **A first-time user on a phone**, ten seconds, distracted. Where does the eye go first? Do they know what to do?
2. **The person in DESIGN.md**, in the situation it describes. Does this serve them?
3. **A designer who has seen a thousand AI apps.** Which tells from `design/guide/TELLS.md` and unslop's signs are left? Does anything look like the tasteful median?
4. **DESIGN.md itself.** Every place the screen breaks a decision: an accent used for something that isn't its job, a font doing the wrong job, a refusal broken, spacing off the grid.

## Return

- The three fixes that matter most, ranked, each with: what's wrong, which seat saw it, where it is on the screen, and the specific change (with values).
- Anything that's genuinely good and should be kept, in one or two lines. Saying a screen is good when it is matters as much as finding problems.
- What you couldn't judge (a state you didn't see, a width you didn't get).

Don't fix anything. The user reads this and decides which findings are right.
