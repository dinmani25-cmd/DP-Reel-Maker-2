# DP Reel Maker — Browser Studio

A free, responsive, browser-based vertical reel editor. The GitHub Pages application is a standalone HTML/CSS/JavaScript app; it does not require Python, Gradio, a server, an account, or API keys.

## Browser editor features

- Responsive layout for desktop, tablet, and mobile browsers.
- Scene script split into editable timeline cards.
- Upload a main character image and optional pose images.
- Add an image or video background to each scene.
- Per-scene duration and character action (auto, idle, walk, dance, jump, wave, sleep).
- Live 9:16 preview, playback controls, and timeline scrubbing.
- System speech synthesis for narration preview.
- Optional recorded voice-over file and background music mixed into the exported recording.
- Caption styles and placement.
- Browser-side WebM export using Canvas capture and MediaRecorder.

## Run / publish

The app is static and can be hosted on GitHub Pages. It runs directly in a modern browser; no build step is required. Open `index.html` locally or publish the repository root with GitHub Pages.

## Privacy

Images, scene clips, voice-over and music are handled locally in the active browser session. The application does not upload media to a server or persist it between sessions. Closing or refreshing the page clears the working project.

## Export notes and limitations

- WebM is the browser-native export format used here. MP4 export is not guaranteed because browser MediaRecorder codec support varies.
- System speech synthesis is a preview feature; use a recorded voice-over audio file when narration must be embedded in the exported reel.
- Export requires Canvas capture and MediaRecorder support. Current Chrome and Edge are recommended; some mobile browsers may restrict long background renders or downloads.
- Character motion is procedural 2D animation applied to uploaded artwork. This is not generative AI video and does not create new 3D character footage.
- Crossfade is represented by a short visual fade at scene entry; advanced multi-track editing and frame-accurate audio alignment remain future enhancements.

## Development

No dependencies or package installation are needed. The production web entry point is the self-contained `index.html`. Legacy Python/Gradio experimentation is kept separate and is not required by the browser editor.
