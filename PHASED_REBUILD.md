# DP Reel Maker — phased rebuild plan

## Source of truth
The initial backend design is supplied in `dp-reel-maker-2.zip`. It is a Python/Gradio application with a scene pipeline, TTS, visual providers and FFmpeg assembly. This is not compatible with GitHub Pages as a runtime; Pages can only host the current static frontend. The Python application needs a Python host (for example, a free Hugging Face Space) or a user-run local environment.

## Release rule
All work is developed on feature branches. Nothing is merged to `main` or deployed until the user reviews the preview and explicitly approves the phase.

## Phases

### Phase 1 — Foundation and interface contract (current)
- Review the supplied Python architecture and dependencies.
- Confirm free-only constraints and local file privacy.
- Establish the target runtime separately from GitHub Pages.
- Agree the user-facing flow and input/output contract before implementation.

### Phase 2 — Script and scene planning
- Accept the user's script or topic/details.
- Parse into editable scenes with narration, visual prompt, action and duration.
- Keep an offline fallback; local LLM is optional, never required.

### Phase 3 — Character and visual assets
- Upload a main Timmy image and optional pose images per session.
- Generate or accept one visual per scene.
- Maintain character consistency where supported; clearly label limits.

### Phase 4 — Voice and audio
- Preview and synthesize narration using a free voice provider.
- Allow user-recorded voice-over as a fallback.
- Mix optional royalty-free music.

### Phase 5 — Reel assembly and export
- Render vertical video with FFmpeg, scene transitions and captions.
- Validate audio/video duration and output file integrity.
- Offer MP4 where supported by installed codecs.

### Phase 6 — UI, device testing and production
- Test on desktop and Android tablet.
- Fix issues before approval.
- Only after explicit approval, merge and configure production hosting.

## Free-only policy
No paid API, subscription, mandatory account or hidden usage fee. Any optional free-tier service must be labelled with its quotas and limitations. GPU video generation is optional and must not be represented as guaranteed on free CPU hosting.

## Privacy
Uploaded character images, audio and scene media should be temporary working files, not stored in browser local storage or committed to the repository. Generated output is retained only as long as needed to download it, unless the user explicitly chooses otherwise.

## Current preview status
Phase 1 is a design/architecture checkpoint. It is not a production release and does not change the live app.
