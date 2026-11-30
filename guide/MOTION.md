# Motion

Starting numbers. Check them on the real screen; they're where to begin, not laws.

- **Press:** 100 to 160ms, scale to 0.97, ease-out. Never ease-in. Press and release shouldn't share a duration. Over 200ms on something you tap often feels like lag.
- **Hover:** 50 to 150ms, and only on devices that hover: wrap it in `@media (hover: hover) and (pointer: fine)` or phones fire it on every tap.
- **Stagger:** 30 to 80ms between items, and the whole stagger finishes under 400ms. Cap how many items stagger, not the delay.
- **Scroll reveal:** move 16 to 32px. 400px is a ride, not a reveal. And not on every section.
- **Order:** things enter in reading order, headline before body before button. Decoration arrives last.
- **One moment:** each screen gets at most one authored motion moment. Everything else is quick and quiet.
- **Only animate `transform` and `opacity`.** Everything else drops frames on a phone.
- **Respect reduced motion.** Under `prefers-reduced-motion: reduce`, nothing loops and nothing travels.
- **Loops:** linear timing for something that should spin at constant speed; eased timing makes it lurch.
