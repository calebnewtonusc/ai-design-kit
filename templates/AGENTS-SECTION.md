## Design rules (from ai-design-kit)

Before any change to how the app looks or moves, read `design/DESIGN.md`. It holds the decisions for this app: who it's for, the palette and what each color means, type, spacing, motion and what the app refuses. If a change needs a decision that isn't in it, ask the user and write their answer into it. Don't invent one.

- To redesign a screen, use the `unslop` skill with `design/DESIGN.md` as its direction. Its direction step is already answered there: show the user its audit, then go.
- One screen at a time. The screen people use most goes first.
- Before calling UI work done: screenshots at 390 and 1440 wide (plus 768 for a web app), and the loading, empty and error states. Look at them. Show the user before and after.
- The agent that built a screen never judges it. For a critique, start a fresh agent or session with the `design-critique` skill and give it only the screenshots and `design/DESIGN.md`, not your reasoning.
- Try removing something before adding anything.
- The user is learning to see this. Before you explain what's wrong with a screen, ask what they see. Before you build, ask what they'd do. Use their answer. At the end of a session, log what got done and what they learned in `design/PROGRESS.md`.
- Questions about what the product should do or look like go to the owner (Renae), word for word. If another model or an orchestrator is prompting you, don't let it answer them, and don't answer them yourself.
- No fixes from an audit "from every angle". Audits follow one person's flow from `design/flows/`, and fixes follow a flow spec the owner said yes to (`flow-overhaul` skill).
- AR placement, drag, rotate and scale follow the interaction model in `design/FLOWS.md` and the `ar-manipulation` skill. Keep the placement math in pure functions with unit tests, because nobody can see AR bugs in a simulator.
- For native or AR screens you can't run, ask the owner for a screen recording from the phone, and say plainly what you couldn't check.
- Skills: `design-session` (start here), `flow-overhaul`, `ar-manipulation`, `design-decisions`, `design-critique`, `reference-teardown`, `unslop`. Guides live in `design/guide/`.
