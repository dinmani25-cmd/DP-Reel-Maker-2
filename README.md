# DP Reel Maker 4.0 — Free Timeline Studio

A browser-only vertical reel editor. Build a story scene by scene, combine Timmy character art with your own scene photos or video clips, record narration with your microphone, add background music, and export the composition.

## Free by design

- No paid AI APIs, API keys, accounts, subscriptions or backend.
- All images, videos and audio stay in the current browser session.
- No local storage or automatic uploads.
- Runs as a static website; no build step or package installation.

## Use

1. Open the published site in a current Chrome browser.
2. Paste your script. Each non-empty line becomes one scene.
3. Upload a main Timmy PNG/JPG/WebP.
4. Optionally upload extra character pose images.
5. For each timeline scene, attach a photo or video clip. If you skip this, the app creates a stylized background.
6. Select the character motion and pose for each scene.
7. Record a voice-over with the microphone. The recording is included in the export. You can also add a music file.
8. Preview the story, render the video, then tap **Save video to device**.

## Current capabilities and honest limits

- Scene-by-scene timeline with user-provided image/video backgrounds.
- Character sticker compositing with motion presets (idle, walk, dance, jump, wave, sleep).
- Optional extra character pose images and per-scene pose selection.
- Script captions and simple scene transitions.
- Microphone voice-over recording and optional music mixed into the exported recording.
- Browser speech synthesis for preview only; device speech is not embedded in the exported video.
- MediaRecorder export uses MP4 when supported by the browser, otherwise WebM.
- Video export depends on browser codec support and keeping the page open and awake during rendering.

This is a free local compositor, not an AI video generator. A single still image cannot create genuinely new 3D body poses, facial expressions, lip-sync or new character-consistent cinematic footage. To get the visual quality of the supplied reference videos, use original pose artwork or video clips as scene/character assets. The editor assembles those assets, adds movement, captions, narration and music. It does not call a paid or free remote AI generation service.

## Run locally

Clone the repository and open `index.html` in a modern browser or serve the folder using any static web server. No dependencies are required.

## Privacy

Selected files are held in browser memory/object URLs only. They are not uploaded or saved by this app. Refreshing or closing the page clears the session. Microphone access is requested only when you tap **Record voice-over**.


## Rebuilt Python rendering engine

The new Python/Gradio rendering engine is in [`python-engine/`](python-engine/README.md). It is separate from the root GitHub Pages interface because Pages cannot run Python or FFmpeg. See its README for local setup, free-stack details and limitations.
