# Install (for the agent)

You're installing this kit into the user's app repo. The user asked for it in their own words in chat. Do only what's below, show them what you added, and change no app code.

## 0. Check where you are

- Run `git rev-parse --show-toplevel`. That's the app root. If it fails, the folder isn't a git repo: ask which folder their app lives in and stop.
- Run `git status --short`. If there are uncommitted changes, tell the user and offer to put the install on a new branch called `design-kit`, so nothing mixes with their work.
- Check what you have: `command -v git node`. Node is optional. If `node` is missing, skip the scan in step 5 and do it by reading code against `design/guide/TELLS.md`. Never install Homebrew.

## 1. Get the kit and unslop

Clone both into a temp folder outside the app:

```
git clone --depth 1 https://github.com/calebnewtonusc/ai-design-kit "$TMPDIR/ai-design-kit"
git clone --depth 1 https://github.com/heydamir/unslop "$TMPDIR/unslop"
```

## 2. Copy into the app

From the app root, create these (make folders as needed):

| Copy from                                      | To                                                    | Why                                                                                  |
| ---------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `$TMPDIR/ai-design-kit/guide/`                 | `design/guide/`                                       | The process, tells, case studies and motion numbers, readable by every agent         |
| `$TMPDIR/ai-design-kit/DWELLIE.md`             | `design/DWELLIE.md`                                   | Only if the app is Dwellie: a first read of its two flows, used by the first session |
| `$TMPDIR/ai-design-kit/PATH.md`                | `design/PATH.md`                                      | The learning path                                                                    |
| `$TMPDIR/ai-design-kit/templates/DESIGN.md`    | `design/DESIGN.md`                                    | Only if `design/DESIGN.md` doesn't exist. Never overwrite one                        |
| `$TMPDIR/ai-design-kit/tools/slop-scan.mjs`    | `design/slop-scan.mjs`                                | The scanner                                                                          |
| each folder in `$TMPDIR/ai-design-kit/skills/` | `.claude/skills/` and `.agents/skills/`               | Claude Code reads the first, Codex the second                                        |
| `$TMPDIR/unslop/skills/unslop/`                | `.claude/skills/unslop/` and `.agents/skills/unslop/` | Damir's skill, whole folder. Keep its credit lines                                   |

Then create `design/PROGRESS.md` with:

```
# Design progress

Level: 1 (see design/PATH.md)
Screens done: none yet

## Log
```

Also create `design/FLOWS.md` with exactly:

```
# Flows

Not decided yet. Run the flow-overhaul skill with the owner before building any flow. Agents: don't fill this in yourselves.
```

If `ls ~/.claude/plugins` shows an `unslop` folder, the user already has the unslop plugin. Skip copying unslop into `.claude/skills/` so the two don't fight.

## 3. Wire the instructions

Append the block in `$TMPDIR/ai-design-kit/templates/AGENTS-SECTION.md` to `AGENTS.md` at the app root (create it if missing). Codex and most orchestrators read that file.

Then make sure `CLAUDE.md` at the root contains the line `@AGENTS.md`: create the file with just that line if it doesn't exist, or add the line at the end if it does. Claude then reads the same rules as Codex from the one file.

## 4. Show the user

List every file you created or changed, in one short list. Show the diff of `AGENTS.md` and `CLAUDE.md` so they see exactly what the agents will now follow. Don't commit unless they ask. If they use GitHub Desktop, tell them the changes show up there to commit.

## 5. Run the scan

```
node design/slop-scan.mjs .
```

Don't explain the results yet. Tell them the total count and say: "Before I explain these, open your app and tell me the three things that look most generated to you. Then start a new chat in this folder and say /design-session." A new chat matters: `CLAUDE.md` and the skills load when a session starts, so this one doesn't have them yet. The order matters too: they look first, then the scan results come in. That's Level 1 of the path.

## 6. Clean up

Optional. Delete `$TMPDIR/ai-design-kit` and `$TMPDIR/unslop`. If a permission prompt for the delete would worry the user, skip it: the temp folder clears itself.
