# DP Reel Maker 2

A lightweight browser-based reel maker. Paste a script, optionally upload Timmy's photo/sticker, choose a free AI voice and create a vertical reel.

## Use
1. Paste the script. Blank lines separate scenes.
2. Optionally upload Timmy's image (transparent PNG works best).
3. Choose a Kokoro voice and voice speed.
4. Press **Create my reel**, preview it and download the video.

## Features
- Mobile-first web app; no installation, account or API key.
- 9:16 vertical canvas with simple character movement and captions.
- Optional uploaded character image, held in browser memory only.
- Kokoro text-to-speech runs in the browser using a free model (first download about 90 MB).
- WebM or MP4 recording depending on browser codec support.
- PWA install support and Android debug APK workflow.

## Notes
- Current Chrome/Edge are recommended. Keep the page open during rendering.
- Voice model download requires internet on first use.
- Character movement is simple 2D movement, not generative 3D animation.
- Uploaded photos are not sent to a server or saved between sessions.
- This version uses your script as provided; no external script-expansion service is required.

## GitHub Pages
Set **Settings → Pages → Build and deployment → Source: GitHub Actions**. The included workflow deploys the root site on pushes to `main`.
