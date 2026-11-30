# The process

The order we work in on every UI. Each step is cheap and skipping any of them is where slop comes from.

## 1. Name who it's for and where they are

One sentence: who opens this screen, where they are, what they want in the next ten seconds. "A student on their phone between classes checking if a room is still open" decides more than any color.

Then pick the screen's job. Is it there to persuade (a landing page), to get something done (a form, a booking), to be read (a listing, a profile), or to be used again and again (a feed, a dashboard)? A landing page and a settings screen should not look like each other.

## 2. Pick one source of truth for the look

Something real that already has the feel you want, so the agent copies a decision instead of averaging the internet:

- Your own pitch deck or brand. SoundCheck's colors were sampled from the pixels of our class deck, every one, and the code says so in a comment. The app looks like the deck because it is the deck.
- A real app you admire, measured (see the `reference-teardown` skill).
- A material or place from the app's world. A housing app could live near floor plans, keys, window light, paint chips. Pick one.

Write it in `design/DESIGN.md`. Every agent reads it from then on.

## 3. Decide the tokens, small

- **Color.** A neutral ramp tinted toward your world, never pure black or pure white. One accent with one meaning ("you can tap this", or "this is yours"). A test you can actually run: if the accent fills something that isn't its meaning, that's a bug.
- **Type.** Two or three faces, one job each. On a client site we used one for reading, one mono for labels and numbers, and one serif italic for exactly one word per heading. If it ever reads busy, the third face goes first.
- **Spacing.** A 4px grid. Tight inside a group, loose between groups.
- **Refusals.** The list of what this app never does. This is where taste lives. Ours have included no cards, no shadows, no rounded corners, no stock photos, no stats we can't source, and "nothing on screen is blank waiting to become something".

## 4. Subtract before you add

Look at the screen and remove one thing before adding anything. A label nobody reads, a second button, a decorative icon, a paragraph. People almost never try removing unless someone says removal is allowed, and models never do. Say it out loud to the agent every time.

When a cofounder on one of our sites said the homepage was "an overwhelming amount of text", we cut it from about 1,650 words to 743 and wrote a test that fails if the visible words go over budget. The drawings carry the argument now.

## 5. Show the thing itself

The generated move is describing the product. The designed move is showing it. A messaging feature shows a real looking thread, a listing shows a real listing with plausible data, a practice tool shows the instrument, not a table about the instrument. If a panel would say "nothing here yet" on load, it shouldn't be on screen yet.

## 6. Build every state

Loading, empty, error, and a long version of the real content (a name that's 40 characters, a listing with 30 photos). The prompt only ever describes the happy path, so these are always what's missing.

## 7. Look at it at every width

390, 768, 1024, 1280, 1440. On SoundCheck we checked only 390 and 1440 the first time, and the room code ran into the form at a width in between. Never gray out a choice to force an earlier step. Let the tap point at what's missing.

## 8. Have someone else judge it

A fresh agent that didn't build it, with only the screenshots and DESIGN.md. Then real people, blind, A versus B. Their words beat any checklist, including this one.
