# Giving an agent a screen recording

Agents can't watch video directly, and nobody can run AR or a RoomPlan scan in a simulator, so recordings from your phone are how the agent sees Dwellie. Turn them into something it can read.

## Record it right

- Screen record on the phone (Control Center, the record button). Long-press the record button and turn the microphone on.
- Talk while you do it: what you're trying to do, what you expected, what happened instead. "I'm dragging the poster up the wall and it's sliding along the floor." Your narration is the most useful part.
- One flow or one bug per recording, under two minutes.
- AirDrop it to your Mac and drop it in `design/recordings/` (add that folder to `.gitignore` so videos never get committed).

## Turn it into frames

Ask the agent: "Turn design/recordings/<file>.mov into a contact sheet and a transcript, then tell me what you see before I explain."

It needs `ffmpeg` for frames. If `command -v ffmpeg` finds nothing, the agent tells you and asks before installing. Without it, take 6 to 10 screenshots at the key moments instead and drop those in the folder.

With ffmpeg, one frame every few seconds tiled into a single image:

```
ffmpeg -i in.mov -vf "fps=1/4,scale=240:-1,tile=8x2" -frames:v 1 sheet.jpg
```

For the narration, have the agent pull out the audio and transcribe it with whatever it has, or just type what you said under the sheet. A sentence of what you meant beats a perfect transcript.

## Then

The agent writes what it sees step by step (screen, action, result) before you tell it the problem. If it misses what you were showing, that's a sign the problem is subtle, and worth writing down in `design/flows/`.
