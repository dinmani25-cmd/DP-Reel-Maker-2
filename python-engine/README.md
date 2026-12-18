# DP Reel Maker — Python engine source

This folder is reserved for the Python/Gradio engine supplied in the user's `dp-reel-maker-2.zip` source package.

The reviewed package contains:
- Gradio interface (`app.py`)
- Typed reel/scene models (`reelmaker/schema.py`)
- Script planning with optional OpenAI-compatible local LLM and offline fallback
- Edge TTS narration with word timings
- Pollinations image generation and experimental LTX-Video provider
- FFmpeg assembly, captions and music mixing
- Pytest coverage and CI workflow

**Phase 1 decision:** keep this engine isolated from the existing GitHub Pages frontend until the deployment runtime is selected. A Python/Gradio app cannot execute on GitHub Pages. The target must be a Python-capable host or a local run environment. Do not place user uploads, API credentials, generated videos or private media in this repository.

See [the phased rebuild plan](../PHASED_REBUILD.md).
