# Dwellie: first read from your two videos

Setup copies this into your app as `design/DWELLIE.md`, and your first `/design-session` starts from it. It's a read from someone outside the project, so Claude asks you before treating any of it as a decision.

## What the videos show

Video 1 (real phone): scan the room with RoomPlan ("6 walls, floor"), review the floor plan, then My Room as a 3D model with the camera off. Adding an area rug and a writing desk, moving them with Move and Rotate buttons, arrow nudge buttons, and a round joystick in the corner.

Video 2 (simulator, Justin's story): a questionnaire (occasion, school, move-in date, how much you're furnishing, when, budget), choose a template room, then the dorm room view, a Suggestions sheet with filters, and an Itinerary with delivery, check-in and route previews.

## The big one: three apps on one screen

Justin's flow carries a room planner, a shopping recommender and an errand itinerary at the same time. The 3D room should be the moment the app lives on, but in the dorm view it's a gray box seen from a wall corner, with nothing visible in it, while a list panel takes about 60% of the screen. The thing that makes Dwellie different is the smallest, emptiest part of the screen.

Questions only you can answer (flow-overhaul will ask these properly):

- For Justin, what is "done"? Seeing his room furnished? A shopping list under $150? Everything bought and delivered by Jan 9?
- If it's the room, the room should fill the screen and the list should be a sheet you pull up. If it's the list, the 3D view should shrink to a thumbnail you tap to open.
- Does the itinerary (delivery, check-in, routes) belong in this class demo, or is it a later feature?

## Moving things (video 1)

- The app is a scanned room model, not live AR, which is good news: RoomPlan gives every wall's exact position, so wall items can be locked to a wall's plane with simple math. See the ar-manipulation skill, section 0.
- Move and Rotate are mode buttons. Gestures are measured to cause far fewer mistakes than modes: one finger drags the selected item, two fingers twist it.
- The joystick is a game control. People end up steering the camera instead of the furniture. One finger on empty space orbits, pinch zooms, and a button flips to straight top-down, the easiest view for arranging a room.
- The camera starts at angles where a desk fills the whole screen or the room is cut off. Open framed on the whole room from a high corner.
- The floor is a bright saturated blue and the rug a strong salmon, so the room reads as a diagram, not a dorm. Muted, real-material colors would let the furniture be the thing you look at.

## Looks (video 2)

- "(mock)", "(preview)", "(simulated)" on nearly every line. One honest line at the bottom ("Demo data. Nothing is bought.") does the same job.
- Every item has a tiny gray meta line (store, size, material, delivery). Show the name, price and a picture. The rest goes on tap.
- The Suggestions sheet opens with four rows of filter chips before any suggestions. Show suggestions first, filters behind one button.
- The questionnaire is solid: one question at a time, prefilled for the demo. It's the strongest screen, and the rest of the app can borrow its pace and type.

## Start here

1. Install the kit (SETUP.md), then run flow-overhaul on Justin's flow first.
2. Answer the question rounds yourself, by voice if typing is slow. Don't let ChatGPT or Dot answer them.
3. Fix moving things with ar-manipulation in parallel, since the plane math doesn't depend on any flow answer.
