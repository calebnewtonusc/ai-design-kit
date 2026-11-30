---
name: reference-teardown
description: Measure an app or site the user admires next to their own app, value by value, to learn why it feels better and what mechanism to borrow. Use when the user says "why does X look so much better", "make it feel like X", names a reference app, or can't say what's off.
---

# Reference teardown

"It feels better" is a measurement nobody has taken yet. This skill takes it. You borrow mechanisms (a type scale, a spacing rhythm, how a screen changes on tap), never a brand: no copying their words, logo, illustrations or brand colors.

## Steps

1. Get the reference from the user: a URL, or screenshots if it's a native app. Ask what specifically they like about it. Write that down; it's what you're measuring toward.
2. Pick matching pairs: their home or main screen against the app's equivalent, their list against the app's list, and so on. Pair by role, not by heading text.
3. For a web reference, open it in a browser at 1440 and 390 and run this in the page console (or through your browser tool) on each section:

   ```js
   [...document.querySelectorAll("h1,h2,h3,p,button,a")]
     .slice(0, 40)
     .map((e) => {
       const s = getComputedStyle(e),
         r = e.getBoundingClientRect();
       return {
         tag: e.tagName,
         text: e.innerText.slice(0, 30),
         size: s.fontSize,
         lh: s.lineHeight,
         track: s.letterSpacing,
         weight: s.fontWeight,
         font: s.fontFamily.split(",")[0],
         color: s.color,
         w: Math.round(r.width),
         pad: s.padding,
         radius: s.borderRadius,
       };
     });
   ```

   Do the same on the user's app. For a native app, measure from screenshots at the same device width.

4. Write a table per section pair: value, theirs, ours, difference. Real numbers, never "approximately". Save it to `design/teardowns/<reference>.md`.
5. Name the three differences that most explain what the user said they like. Usually it's type scale, spacing between groups, and how few things are on screen.
6. Turn each into a proposed DESIGN.md change. Ask the user which to adopt. Write only the ones they pick.

## Teach it

Before step 3, ask the user to guess what the biggest difference will be. After step 5, ask if they were right. At Level 3 of the path, have them find one value themselves with right click, Inspect, before you run the script.
