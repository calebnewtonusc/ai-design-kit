# Case studies

Three real projects, what they looked like before they were right, and what fixed them. The fixes are the lesson; the first versions are what an agent does by default.

## SoundCheck (a party quiz from your friends' Spotify)

**First version:** a working quiz that looked like a demo. Generic dark UI, Inter, an indigo button. Every test passed. The feedback in the first hour, in order: match the exact vibe of the slideshow; this is a real product, not an MVP; did you include everything on the slides; it has to be good enough that friend groups use it every week.

**What fixed it:**

- **The deck became the design system.** Every color in the CSS was sampled from the pixels of our class pitch deck and the file says so. Cream text on near-black, a deep blue, a forest green, a mustard for selection. The display type is the deck's wide black face (Archivo at 125% width, weight 900, uppercase, line height 0.86). A printed paper grain sits over every colored panel because the deck had it.
- **A checklist from the slides before code.** Every feature, mode and card on every slide became a line, and the build wasn't done until each was built or named as not built.
- **One default path.** Playtests scored joining a room 3.8 out of 5, so Quick picks became the one obvious way in and every other option moved behind "More ways to join". Fewer choices on screen made it feel more designed, not less.
- **Six widths.** After checking only phone and desktop, a laptop width showed the room code running into the form and options grayed out. Now every screen gets 390, 768, 1024, 1280, 1440 and 1920. A later pass sized it for 40 people in one classroom on a projector.
- **The in-person moment.** After each reveal the person a question was about gets a callout to tell the room why. That came from watching groups play, not from the UI.

**Lesson:** if you have a deck, a brand, or anything real, the agent should copy it exactly, down to the hex values. Ask "did you include everything" before anyone else does.

## A church-tech startup site

**First version:** a stack of sections with paragraphs, an orange accent, cards. The cofounder said it was "an overwhelming amount of text" and didn't like the orange. Then it got called "a slide deck" and "1 dimensional".

**What fixed it:**

- **A world.** The idea became "an engineering drawing of a church": church architecture (a rose window, a dome, a cornerstone) drawn as thin-line technical plates on warm paper. Every visual belongs to that one world.
- **One accent, moved everywhere.** Orange was swapped for royal blue, and then every other color was moved to royal's exact hue (225 to 228) so nothing drifted toward violet. Even the ink is a blue-black.
- **A word budget with a test.** Home went from about 1,650 words to 743, and a test fails the build if the visible words go over the budget. Cut before adding.
- **The screen holds still and the scroll changes what's on it.** Instead of stacked sections, one pinned scene where scrolling swaps the content. That killed the slide deck feel.
- **A written refusals list:** no cards, shadows or rounded corners, no stock photos, no stats without a source, royal solid or absent and never faded, nothing blank waiting to load, and one dark band on the whole page.
- **Show the product.** A Mac-style app window showing the real inbox a pastor would use, with one blue bubble for the reply they approved.

**Lesson:** the refusals list does more than the palette. Write down what the app will never do and put it where every agent reads it.

## Taking apart a startup's site

We wanted to learn why one AI startup's landing page felt so much better than ours, so we rebuilt it section by section and measured both at 1440 wide: section height, heading size, line height, letter spacing, weight, alignment, width, line count, how many elements painted, how many controls. One row per section per value, both numbers and the difference, never "approximately".

What it taught: their headings were 40px with 44px leading and slightly negative tracking, and section after section matched to the pixel once measured. Their "polish" was a hundred small exact numbers, not a secret effect. We kept the mechanisms (the pinned hero, the thin-line plates, the type scale) for our own site and wrote a checker that fails if any of their copy ends up in ours.

**Lesson:** "it feels better" is a measurement you haven't taken yet. Measure the app you admire, borrow how it works, and never its words, logo or brand colors.
