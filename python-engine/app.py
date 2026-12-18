"""DP Reel Maker 2 Python UI. Run: python app.py"""
import os
import gradio as gr
from reelmaker import config
from reelmaker.schema import ReelInput
from reelmaker.pipeline import run

def make(title, details, voice, seconds, captions, music, progress=gr.Progress()):
    inp = ReelInput(title=title, details=details, voice=voice, target_seconds=int(seconds), captions=captions, music_path=music or "")
    msgs = []
    path = run(inp, progress=lambda m: (msgs.append(m), progress(min(len(msgs)/20, 1), desc=m)))
    return str(path), str(path.parent / "script.txt")

with gr.Blocks(title="DP Reel Maker 2") as demo:
    gr.Markdown("# DP Reel Maker 2\nCreate a narrated vertical reel from your script.")
    title = gr.Textbox(label="Title / topic")
    details = gr.Textbox(label="Script details", lines=8)
    voice_names = list(config.voices())
    voice = gr.Dropdown(voice_names, value=voice_names[0], label="Voice-over")
    seconds = gr.Slider(15, 90, value=30, step=5, label="Target length (seconds)")
    captions = gr.Checkbox(True, label="Burn in captions")
    music = gr.File(label="Background music (optional)", type="filepath")
    go = gr.Button("Make reel", variant="primary")
    video = gr.Video(label="Generated reel")
    script = gr.File(label="Narration script")
    go.click(make, [title, details, voice, seconds, captions, music], [video, script])

if __name__ == "__main__":
    demo.queue().launch(server_name="0.0.0.0", server_port=int(os.environ.get("PORT", "10000")))
