# UX theory, the parts that change what you build

From Caleb's UX engine research, which traced every number to its source. These are the findings that most often change a decision. Agents should cite them when they explain a call; you should be able to explain them yourself.

## Why asking an AI to "make it better" keeps making slop

Models are trained on human ratings, and people rate familiar, typical things higher. That bias gets baked in and sharpened, so the model's default is the average of everything it saw (measured on 6,874 response pairs, arXiv:2510.01171). "Make it better" or "audit it from every angle" asks for exactly that average.

And fixing it afterward barely works. In a preregistered study (n = 81, arXiv:2604.24444), people edited AI drafts to sound like themselves. The result still read closer to the AI than to their own writing, and they believed it was theirs. Polishing generated output changes little.

What works is narrowing what the model draws from: a specific source to copy (your deck, a measured reference app), and decisions a human made, written down. A model judging "is this good" is unreliable; judging "does this match these decisions, item by item" is something it can actually do. In this kit those are `DESIGN.md`, the flow specs in `design/flows/`, and the question rounds that fill them.

## Modes

A mode the user physically holds (keeping a finger down) prevents mistakes far better than a mode the app shows on screen. Expert errors: 8.0 with a keyboard toggle, 4.5 with a toggle plus visual feedback, 2.6 with a held pedal (Sellen, Kurtenbach and Buxton 1992). Experts made more mode errors than beginners.

For Dwellie: gestures (drag, twist, pinch) instead of move, rotate and scale buttons.

## Confirmations

When an app asks "are you sure?" every time, saying yes becomes part of the action, so it confirms the mistake too (Norman). Use undo instead.

## Change blindness

People miss changes they aren't looking for: in one study, 58 to 64% of people never noticed a key instruction had changed (Bravo-Lillo et al. 2013, 872 people). Never make a quiet visual change the only sign something happened. When an object snaps to a wall, pair the snap with a haptic tick or a short visible cue.

## Latency

Touch thresholds depend on the action: about 11ms for dragging under your finger, 69ms for a tap (Jota et al.). A dragged object that trails your finger feels broken even when it's technically fast. Taps have more room.

Generated answers flip this: in one study (Tan et al., CHI 26, 240 people), an AI response that came in 2 seconds was rated less thoughtful than the same answer at 9. Speed isn't always the thing to optimize.

## States

The prompt only describes the happy path, so loading, empty and error are what's missing in nearly every generated app. In AR add: no surface found yet, tracking lost, too dark, and an object placed somewhere it doesn't fit.

## Menus and choices

Hick's law (more choices, slower decisions) gets quoted to split menus up, but menu search is measured as roughly linear and the law can argue against splitting. The practical rule that holds: one obvious default path, with the other options one tap away. SoundCheck's join screen scored 3.8 out of 5 until it had one default.
