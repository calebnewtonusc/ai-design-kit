# Tells

unslop's list (`.claude/skills/unslop/references/signs.md` once installed) covers the surface tells: purple gradients, glows, emoji icons, shouty copy, uneven spacing. Read it first. This file is what's left after a screen passes that list and still looks generated, which is where most "clean" AI apps end up.

## The tasteful median

Once a model stops doing purple gradients, it does this instead: a serif display headline, one italic accent word in gold, an uppercase label over every heading, outline buttons, lots of cream. It passes every linter and it's the new template. We shipped exactly this once for a site meant for older people opening links from texts, and it read as AI slop on sight. What fixed it was picking the look from the reader: big, plain, high contrast signage type (Atkinson Hyperlegible, made by the Braille Institute for low vision), and one accent color whose only meaning was "you can tap this".

Fix: pick the stance from who uses it and where, never from what looks tasteful.

## Layout tells

- **Same-size cards as the page structure.** Three or six identical boxes, icon plus heading plus line. Cards inside cards are always wrong.
- **A small label over every heading** ("FEATURES", "HOW IT WORKS"). Target zero.
- **Section numbers** (01, 02, 03) when the order doesn't mean anything.
- **The hero metric.** Giant number, small caption, three supporting stats, on a page that's supposed to persuade.
- **Every section the same layout.** Count the layout families on a long page. Eight sections and two families reads like a slide deck. One of our sites got called "1 dimensional" for exactly this.
- **A modal** for something that doesn't need to interrupt.
- **Everything centered** in one narrow column, on a screen that has room.

## State tells

- No loading, empty or error state, so the first real user sees a blank box.
- A panel that says "No items yet" on first load. Dead space reads as unfinished.
- Placeholder data: `John Doe`, `123 Main St`, `$1,234`, a `+1 555` number.
- Browser defaults left alone: the blue focus ring, text selection color, scrollbars, the caret. Theming them is the cheapest sign a page was built and not assembled.

## Color tells

- An accent that means five things, so it means nothing. Count where it appears above the fold. More than three or four and nothing stands out.
- Light or dark mode picked by category ("apps are dark") instead of by where people use it.
- Pure `#000` or `#fff` backgrounds.
- An accent faded over a light background. Royal blue at 40% on cream is lavender, and nobody can read white text on it. Solid or absent.

## Motion tells

- The same fade-up on every section, every time you scroll.
- Things that pulse forever.
- Hover effects on a phone (they fire on every tap).
- Staggered lists that take a full second to appear.

Numbers that work are in [MOTION.md](MOTION.md).

## Copy tells

- "Welcome to Dwellie!" or any headline that could sit on another product.
- Hype words (unslop's signs.md has the list) and "your one-stop" anything.
- Sentences that set up a reveal: denying one thing so the next clause can land the real point.
- Every paragraph ending on a little punchline.
- A five-line subheading under the headline.

## Taste tells you only see by comparing

- Spacing that's even everywhere, so nothing groups.
- Every icon from a different set or a different weight.
- A font nobody chose (the default Inter or system font) with nothing else that has character.
- The screen describes the product instead of showing it.

When you can't say what's off, put it next to an app you love at the same width and measure both. That's the `reference-teardown` skill.
