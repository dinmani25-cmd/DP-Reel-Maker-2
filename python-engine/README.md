---
title: DP Reel Maker 2 - Python Engine
emoji: 🎬
colorFrom: purple
colorTo: blue
sdk: gradio
sdk_version: 5.23.1
app_file: app.py
pinned: false
---
# DP Reel Maker 2 — Python engine

This folder contains the free Python/Gradio rendering engine supplied in the rebuild ZIP. It is kept separate from the repository-root GitHub Pages interface.

## Run locally
Install FFmpeg, then:
`cd python-engine`
`python -m venv .venv`
`pip install -r requirements.txt`
`python app.py`

The default path uses a local OpenAI-compatible LLM endpoint (Ollama) with an offline script fallback, Edge TTS, Pollinations image generation and FFmpeg assembly. External free services can rate-limit or change. LTX image-to-video is optional and requires a compatible GPU; it is not guaranteed on free CPU hosting.

## Privacy
User uploads are used for the current generation only; the app does not include a photo library or persistent user-photo store. Generated files are written to the local output directory.
