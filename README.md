# DP Reel Maker 2

A lightweight, browser-based 9:16 reel maker.

## Use
1. Paste a script. Separate scenes with blank lines.
2. Upload one or more photos or video clips.
3. Optionally upload an audio/voice-over file.
4. Preview, create the video, and download it.

## Privacy
Media is read locally by the browser. The app does not upload your photos, clips, or audio to a server and does not store them after the page session.

## Export
The app records its canvas using the browser's MediaRecorder API. Supported output formats depend on the browser (MP4 or WebM). Current Chrome and Edge on desktop are recommended. Keep the page in the foreground during export.

## Limitations in this first stable rebuild
This version does not generate AI voices, new AI scenes, or 3D character animation. It animates the framing of your uploaded media, displays script captions, and can include an audio file you provide. This keeps the core workflow free of API keys and large model downloads.
