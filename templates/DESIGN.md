# Design

Every agent reads this before changing how the app looks or moves. Decisions live here and only here. When you change your mind, change this file first. Blanks get filled by the `design-decisions` skill, by asking, never by guessing.

## Who and where

- Who opens it:
- Where they are and what they're doing:
- What they want in the first ten seconds:
- How it should feel (three concrete words, not "clean" or "modern"):
- Light or dark, and why (from where it's used):

## World

The place or material this app belongs near. It sets the tint of the neutrals, the accent and any imagery.

-

Source of truth to copy from exactly (a deck, a brand, a photo set, a reference app):

-

## Color

| Token      | Value | Its one job                             |
| ---------- | ----- | --------------------------------------- |
| background |       | Never pure black or white               |
| surface    |       | One step up from background             |
| line       |       | Hairlines, 6 to 16% of the text color   |
| text       |       | Body text, at least 4.5:1 on background |
| muted      |       | Secondary text                          |
| accent     |       | Exactly one meaning:                    |

Semantic colors (success, error) are toned to sit inside this palette and only carry meaning.

## Type

| Face | Job                          | Sizes and weights |
| ---- | ---------------------------- | ----------------- |
|      | Reading                      |                   |
|      | Optional: numbers and labels |                   |
|      | Optional: one display moment |                   |

## Spacing and shape

- Grid: 4px. Tight inside a group, loose between groups.
- Radius:
- Depth (shadows or surface steps and hairlines):

## Motion

Starting numbers in `design/guide/MOTION.md`. This app's one authored moment:

-

## Refusals

What this app never does, even when it would look cool. At least five.

-

## Signature

The one small detail only this app has, used the same way everywhere.

-

## References

Apps measured with `reference-teardown`, and what was borrowed from each (mechanisms only).

-
