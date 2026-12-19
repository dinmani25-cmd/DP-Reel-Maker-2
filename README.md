# DP Reel Maker 2

A simple, free browser-based reel maker for vertical 9:16 videos.

## How to use
1. Paste your script. Separate scenes with blank lines.
2. Upload your character image or sticker.
3. Choose a free Kokoro voice and caption style.
4. Preview with browser speech, then create and download your reel.

## Performance and reliability
- The canvas is drawn only during preview and export, not continuously while idle.
- The Kokoro model is loaded once per browser session and reused for later exports.
- Voice segments are generated before recording starts, so model-loading time is not included as blank video.
- The recording stream includes the generated narration audio.
- Previous object URLs and audio/video resources are released after a new export or when the page closes.
- Progress and error messages are shown during model loading and rendering.

## Privacy
Uploaded images are processed locally in the browser and are not uploaded or saved by this app. Refreshing or closing the page clears the session.

## Compatibility
Use a current Chrome or Edge browser on desktop or Android for the most reliable WebAssembly, Web Audio, Canvas capture and MediaRecorder support. Video format is selected based on browser support (MP4 where available, otherwise WebM). iOS Safari may have different recording and download limitations.

## Voice model
The free Kokoro ONNX model is downloaded from the public model CDN on first use (approximately 90 MB). It is cached by the browser/CDN where supported. An internet connection is required for the first model download. The app uses the quantized q8 WASM runtime to reduce memory requirements.

## Notes
This app creates stylized 2D character motion from the uploaded image, narration and captions. It does not generate new AI 3D footage.
