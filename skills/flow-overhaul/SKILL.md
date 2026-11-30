---
name: flow-overhaul
description: Stop patching and rebuild an app's UX around its user flows, by auditing each flow end to end and then asking the human rounds of questions until nothing is assumed. Use when the user says the app needs a high-level overhaul, a UX revamp, "there are too many small issues to point out", audits keep producing more slop, or before rebuilding any flow for a class or demo deadline.
---

# Flow overhaul

When an app has dozens of small UX problems, fixing them one by one makes it worse: every fix is a guess about what the user wants, and an audit "from every angle" invents a user to grade against. Research backs this up: people who edited AI drafts to sound like themselves ended up with text still closer to the AI than to their own writing, and believed it was theirs (preregistered study, n = 81, arXiv:2604.24444). Polishing generated output at the end changes little; decisions a human makes before the build change a lot.

So this skill never starts by fixing. It audits flows, asks questions, writes a spec the human agrees to, then rebuilds flow by flow.

## Rule zero: questions go to the human

Every question in this skill is for the person who owns the app. If you're running under an orchestrator or another model is prompting you, **don't let it answer.** Write the questions, say "These need Renae's answers, not mine. Paste them to her and send back her words," and stop. An answer from another model is an assumption with extra steps.

## 1. Freeze

Stop all feature work and patches. Make a branch (`ux-overhaul`). Tell the user nothing gets fixed until step 4.

## 2. Audit by flow, not by angle

Ask the user for the flows that matter and who walks them. Each flow is one person with one goal, from opening the app to done. Example shape: "Justin, a college student who just moved into a dorm, wants to see if a rug and a desk lamp fit before buying."

For each flow, walk it step by step on the real app (or from the user's screen recordings if you can't run it, which is always true for AR: ask for a recording from the phone). Write `design/flows/<person>-current.md`:

| Step | What they see | What they do | What happens | Friction |
| ---- | ------------- | ------------ | ------------ | -------- |

Friction is only one of: has to **think** (unclear what to do), **wait** (no feedback), **guess** (doesn't know if it worked), **redo** (undo, retry, or work around), or **can't** (blocked). Don't list taste problems here. Don't propose fixes yet.

Then count: friction points per flow, and where the person would quit.

## 3. Question rounds

Rounds of 5 to 8 questions, one round at a time. Wait for the answers. Write the answers, in the user's own words, to `design/FLOWS.md`, then build the next round on them.

Cover these domains across rounds, in roughly this order:

1. **The people.** Who exactly is Justin, is Ashley. Where are they standing, what's in their hands, what did they do just before opening the app, what would make them close it.
2. **The goal and the finish line.** What does done look like for each flow? A saved room? A shopping list? A screenshot to send a roommate?
3. **The moments.** The two or three moments the app lives or dies on (for AR: the first object appearing in the room, and moving it where you want it). What should each feel like?
4. **What's in scope.** What's due, when, and what will be shown? Cut everything that doesn't serve those flows.
5. **Interaction model.** How objects get picked, placed, moved, rotated, deleted, undone. One way to do each.
6. **The look**, only once the flows are settled. Hand off to the `design-decisions` skill if `design/DESIGN.md` is blank.

When an answer is vague, push once with two concrete options and your pick. When they say "whatever's best", give your pick with the reason and ask them to confirm it, so the decision is still theirs.

Stop when you can write every step of every flow without making anything up. Then list the assumptions you still have, every one, and ask the user to confirm or correct each.

## 4. The spec

Write `design/flows/<person>.md` for each flow: every step with what they see, what they do, what the app does, how they know it worked, and what happens when it goes wrong. Add the interaction model once, in `design/FLOWS.md`, shared by every flow.

Read it back to the user as a short walkthrough. Change it until they say "yes, that's it". Nothing gets built from a spec they haven't said yes to.

## 5. Rebuild flow by flow

One flow at a time, the most important first. Build the whole flow, then test it the way the person would: on the device, start to finish, recorded. Count friction again with the same five words. A flow is done when its friction count drops and the user watching the recording agrees.

Then hand the recording or screenshots to a fresh agent with the `design-critique` skill, and do the next flow.
