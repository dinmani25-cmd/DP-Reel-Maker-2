# Architecture

1. Gradio UI collects topic, details, voice, duration, captions and optional music.
2. Script generation calls a configurable OpenAI-compatible endpoint (Ollama by default); offline fallback groups the supplied details into scenes.
3. Edge TTS synthesizes narration and word timings.
4. Pollinations supplies still images; FFmpeg applies Ken Burns motion. Optional LTX-Video can animate images when a compatible GPU is available.
5. FFmpeg joins scenes, burns timed captions and mixes optional background music.

Main modules: `schema.py` data models, `script.py` narration, `tts.py` voice, `visuals.py` image/animation providers, `captions.py` subtitles, `assemble.py` rendering, `pipeline.py` orchestration.

The root website remains the GitHub Pages UI; this Python engine is isolated under `python-engine/` because GitHub Pages cannot run Python or FFmpeg.
