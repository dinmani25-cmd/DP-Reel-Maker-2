# DP Reel Maker 2.0

A lightweight, browser-based reel maker. Add a script, upload a Timmy sticker for the current session, preview the scenes, and export a vertical video.

## Run locally

No build step or package installation is required.

1. Clone the repository.
2. Open `index.html` in a modern browser, or serve the folder with a local static server.
3. Paste a script. Separate scenes with a blank line.
4. Upload a PNG, JPG or WebP Timmy sticker.
5. Choose Auto, Sticker animation or Cinematic scenes.
6. Generate a preview, then choose Export video.

## Current MVP features

- Responsive creator interface.
- Script-to-scene splitting using blank lines.
- Auto, sticker animation and cinematic visual modes.
- Session-only image/audio object URLs; no local storage or upload endpoint.
- Animated canvas preview.
- Optional background audio file.
- Browser MediaRecorder export. MP4 is used only if the browser supports an MP4 recording MIME type; otherwise WebM is used.

## Important scope note

This first version creates motion-graphics scenes locally in the browser using the supplied sticker. It does **not** yet generate new AI artwork, lip-sync, character-consistent AI video, or synthetic voiceover. Those capabilities require integration with an external image/video/voice generation provider and API credentials. The rendering code is kept modular so those providers can be added in a later phase.

## Privacy

Uploaded images and audio are held in page memory/object URLs only. They are not uploaded to a server and are not persisted by this app. Refreshing or closing the page clears the current session. Avoid using a shared or public device for private media.

## Browser notes

Use a current desktop version of Chrome or Edge for the most reliable recording support. Browser recording formats vary. Some browsers do not support MP4 recording through MediaRecorder and will export WebM instead.
