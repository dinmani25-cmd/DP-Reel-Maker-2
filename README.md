# DP Reel Maker

A simple, free, browser-based reel maker. No Python installation, account, paid API key, or server is required.

## Simple workflow

1. Paste the complete script. Separate scenes with blank lines.
2. Upload one character photo (for example, Timmy).
3. Optionally upload recorded voice-over and background music.
4. Preview scenes and create/download the reel.

## Technology

- Plain HTML, CSS and JavaScript.
- Canvas-based vertical 9:16 composition.
- Browser MediaRecorder export in WebM format.
- Optional local audio files mixed during export.
- Media stays in the active browser session; there is no upload or permanent media storage.

## Run and publish

Open `index.html` in a modern browser or publish the repository root with GitHub Pages. No build step is needed.

## Notes

- Current Chrome or Edge is recommended for video export.
- Export requires Canvas capture and MediaRecorder support.
- The current version uses one uploaded character image across scenes and simple scene-by-scene captions. It is a lightweight starter editor, not AI-generated 3D animation.
- Refreshing or closing the page clears the selected media and project state.
