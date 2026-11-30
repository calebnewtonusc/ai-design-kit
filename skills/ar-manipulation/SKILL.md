---
name: ar-manipulation
description: Diagnose and fix how objects are placed, moved, rotated and scaled in an AR app, so wall items stay on walls and floor items stay on floors. Use when objects move on the wrong plane (a poster sliding along the floor), drift, jump, sink, float, or feel hard to control, or when designing AR placement and gestures from scratch.
---

# AR manipulation

Most "AR feels janky" problems are a handful of engineering bugs plus no interaction model. Fix the model first, then the math, then test on a device. No UX audit finds a plane bug; this skill does.

## 0. Find the stack

Before anything, read the code and say which it is, since the fix differs:

- **iOS, RealityKit / ARKit** (Swift, `ARView`, `RealityView`, `AnchorEntity`, `installGestures`)
- **iOS, SceneKit** (`ARSCNView`)
- **Android, ARCore** (Sceneform, SceneView, or raw ARCore)
- **Unity AR Foundation**
- **Web** (WebXR, three.js, 8th Wall, model-viewer)

Also check which kind of room it is, because many "AR" room apps aren't live AR at all:

- **Live AR:** objects float in the camera feed, placed on detected planes.
- **Scanned room model:** the app scans with RoomPlan (`RoomCaptureView`, `CapturedRoom`) or a LiDAR mesh, then shows a 3D dollhouse of the room with the camera off. Here the walls and floor are known exactly: `CapturedRoom.walls` each have a `transform` and `dimensions`, so every wall's plane (point plus normal) and its edges are right there. Use those as the surfaces in section 2, and clamp wall items inside the wall's width and height. Plane detection problems in section 2 don't apply.
- **Template room:** a premade floor plan with no scan. Same as a scanned model.

Then find the code that handles placement, drag and the camera. Quote the lines to the user.

## 0.5 The camera, for a room model

In a dollhouse view, half of "moving things is hard" is the camera. A view that starts on a wall corner, or fills the screen with a bare gray wall, leaves nothing to grab.

- Open framed on the whole room from a high corner (about 35 to 50 degrees down), with every placed item in view. Give one tap to switch between that and straight top-down, which is the easiest view for arranging furniture.
- One finger on an object moves it. One finger on empty space orbits. Two fingers pinch to zoom and drag to pan. Not a joystick: a joystick is a game control and makes people steer the camera instead of the furniture.
- When an item is selected, cut away or fade the walls between the camera and that item, so it never hides behind a wall.
- Arrow buttons that nudge an item are fine as a fine-tune, never as the main way to move it.

## 1. The interaction model

Write this into `design/FLOWS.md` with the user (they decide; these are the defaults with reasons):

- **Every object has a surface type:** floor, wall, tabletop, or ceiling. A poster is wall. A rug is floor. A lamp is floor or tabletop. This is data on the catalog item, not something the user picks.
- **Placement** casts a ray from the screen center or the tap point against planes of that surface type only, and shows a reticle lying flat on that surface before the object appears.
- **One finger drag moves the object along its own surface.** It never leaves that plane mid-drag. Wall items can hop to another wall only when the finger's ray hits that wall, with a haptic tick on the hop.
- **Two finger twist rotates around the surface normal.** Floor items spin around vertical. Wall items spin around the wall's normal (a tilted poster), or not at all if the user decides posters stay level.
- **Pinch** scales only things without a real size. Furniture from a store keeps its true size; that's the point of trying it in the room. Posters can offer size presets (A3, 18x24) instead of free pinch.
- **Gestures, not mode buttons.** A held gesture can't be in the wrong mode; a "move mode / rotate mode" toggle can. Measured: user-held modes cut expert mode errors by about two thirds against system-held ones (Sellen, Kurtenbach and Buxton 1992).
- **Tap selects, tap empty space deselects.** One object selected at a time, outlined. Delete and duplicate live on a small bar attached to the selection.
- **Undo, not confirm.** A routine "are you sure?" becomes part of the habit and protects nothing (Norman). Give an undo after delete and after every move.

## 2. The bugs, by symptom

**Wall item moves along the floor.** The drag is moving it on the wrong plane. Usual causes:

- The entity is anchored to a horizontal anchor and the built-in translation gesture (`installGestures([.translation, ...])`) moves along that anchor's plane. In RealityKit it's written either `AnchorEntity(plane: .horizontal)` or `AnchorEntity(.plane(.horizontal, classification: ..., minimumBounds: ...))`; search for both, plus a plain world anchor. Fix: anchor wall items to a vertical plane, or replace the gesture with a custom one (below).
- Watch the mesh when you switch a poster to a vertical anchor. A vertical plane anchor's local Y points out of the wall, so a poster built with `MeshResource.generatePlane(width:height:)` sticks straight out like a shelf. Build it with `generatePlane(width:depth:)`, which lies in the anchor's plane, or rotate the mesh -90 degrees around X. Check the result on the device.
- The drag adds the finger's screen delta to the object's x and z. Fix: never use screen deltas for position. Raycast every frame.
- The raycast allows any alignment. Fix: restrict it to `.vertical` for wall items (`ARRaycastQuery` with `alignment: .vertical`, or filter ARCore hits by `Plane.Type.VERTICAL`).

The drag that works, in any stack:

1. On touch down, remember the object's surface plane: a point on it and its normal.
2. On every touch move, cast a ray from the camera through the finger.
3. Intersect that ray with the remembered plane (pure math, no hit test needed): `t = dot(planePoint - rayOrigin, normal) / dot(rayDir, normal)`, position = `rayOrigin + t * rayDir`. Skip the frame if the ray is nearly parallel to the plane.
4. Keep the object's back facing the wall: its forward axis equals the plane normal. Offset it 2 to 5mm off the wall so it doesn't flicker into it.
5. Optionally, also hit test real planes with the right alignment: if the finger is over a different wall, switch planes and tick a haptic.

**Object lags behind the finger.** Direct touch dragging feels laggy above about 11ms of added latency (Jota et al., 45 people, 12,960 trials). Update position in the same frame as the touch. Smoothing is for snaps, never for following a finger.

**Object floats or sinks.** It's placed at a plane's estimated height before the plane settled, or its pivot isn't at its base. Put pivots at the contact point (the bottom of a lamp, the back of a poster) and add a soft contact shadow so it reads as sitting on the surface.

**No wall detected.** Plain painted walls have no texture for tracking, so vertical planes show up late or never. Show a coaching message ("Point at the wall and move slowly"), use LiDAR scene reconstruction when the phone has it, and give a fallback: tap where the wall meets the floor, twice, and build the wall plane from that line.

**Objects jump when tracking updates.** Anchor each placed object to its plane anchor, not to a world position, so it moves with plane refinements.

## 3. Make it testable without a phone

Agents can't run AR in a simulator, so they can't see these bugs. Put the math in pure functions and unit test them:

- `intersect(ray, plane)` returns the point, or nothing when parallel.
- `orientationOnWall(normal)` puts the forward axis on the normal and keeps up as up.
- `dragStaysOnPlane`: a sequence of fake finger rays keeps the object's distance to the plane at zero.

Then the only thing left for the device is feel.

## 4. Test on the device

A matrix, recorded on the phone (screen recording on, voice describing what you expected):

| Object                | Place | Drag | Drag off the edge | Drag to the next wall | Rotate | Low light | Plain white wall |
| --------------------- | ----- | ---- | ----------------- | --------------------- | ------ | --------- | ---------------- |
| Poster (wall)         |       |      |                   |                       |        |           |                  |
| Rug (floor)           |       |      |                   |                       |        |           |                  |
| Lamp (floor or table) |       |      |                   |                       |        |           |                  |

Mark each pass or what went wrong. Give the recording to the agent: it can't feel the drag, but it can read the frames and your narration.
