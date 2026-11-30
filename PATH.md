# The path

Six levels. Every one is done on Dwellie, not an exercise app. Each ends in a checkpoint you do without the agent: it can answer questions, but the work is yours. The agent tracks where you are in `design/PROGRESS.md`.

The rule running through all of it: **the agent types and checks, you see and decide.** If you only ever accept what it suggests, you'll get a cleaner app and no better eye, and the next app will be slop again.

## Level 1: See the slop

You can name what makes a screen look AI-made, and why each thing reads that way.

- Open Dwellie and write down the three things that look most generated to you, before the agent says anything.
- Then compare with `node design/slop-scan.mjs .` and the unslop audit. What did you catch that the scan missed? What did it catch that you didn't see?
- Read [guide/TELLS.md](guide/TELLS.md) and unslop's list at `.claude/skills/unslop/references/signs.md`.

**Checkpoint.** Pick any app or landing page you didn't make (a classmate's, a random AI startup). Name four tells in it and the fix for each, with no agent open.

## Level 2: Decide

Dwellie has a `design/DESIGN.md` with real decisions, and you can defend each one.

- Run the `design-decisions` skill. It asks one question at a time: who uses Dwellie, where they are when they open it, what they're feeling, what it should never look like.
- Pick your accent color and give it exactly one job. Pick fonts with one job each.
- Write the refusals: the things Dwellie will never do even if they'd look cool.

**Checkpoint.** Explain to someone (out loud, no notes) why your accent means what it means and why you picked your type. If you say "it looks clean" or "modern", that's a decision you didn't make yet. Go back.

## Level 3: Steal mechanisms

You can measure what makes an app you admire feel good, and borrow how it works without borrowing its look.

- Pick two real apps in Dwellie's space and one from anywhere that you just love using.
- Run the `reference-teardown` skill on them. It measures heading sizes, spacing, line heights and what happens on tap, side by side with Dwellie.

**Checkpoint.** Open one of those apps in a browser, right click, Inspect, and find one value yourself: a heading's font size, a card's padding, a button's radius. Then say what Dwellie's value is and whether you'd change it.

## Level 4: Rebuild one screen

The screen people use most is redesigned, in all its states, and you can say what changed and why.

- Run `/design-session` and pick the screen. Before the agent builds, say what you'd change. It uses your answer.
- Have it run unslop on that screen with your DESIGN.md as the direction.
- Make it build the loading, empty and error states too. The prompt never mentions them, so they're always the part that's missing.

**Checkpoint.** Put the before and after screenshots side by side at phone width. Without the agent, write three sentences: what changed, why, and what you'd still fix.

## Level 5: Verify like a skeptic

You stop trusting "it looks good" from the agent that made it, including when the agent is right.

- Have a fresh agent run `design-critique` on the screenshots alone.
- Check every size: the smallest and largest iPhone, landscape if the app allows it, and a real phone for anything AR. Things break on the sizes nobody checked.
- Blind test: show three people the old and new screen as A and B, without saying which is new. Ask which they'd rather use and why. Write down their exact words.

**Checkpoint.** Run the blind test yourself with three people. If the new one loses with anyone, find out what they saw.

## Level 6: Run the team

Claude, Codex and your orchestrator work in parallel on Dwellie without drifting from DESIGN.md.

- Read [guide/ORCHESTRATION.md](guide/ORCHESTRATION.md).
- Split a redesign across agents: one screen each, all reading DESIGN.md, one critic that built nothing.

**Checkpoint.** Write the brief for the critic agent yourself: what it gets, what it doesn't get, what it must return. Run it, and judge whether its findings were right.
