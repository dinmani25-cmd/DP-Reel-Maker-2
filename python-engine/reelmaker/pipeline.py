import time
from pathlib import Path
from . import config
from .schema import ReelInput
from .script import generate_script
from .tts import synthesize
from .visuals import make_visual
from .assemble import assemble
def run(inp: ReelInput,out_dir="output",progress=lambda msg:None):
    cfg=config.settings(); voices=config.voices(); voice_id=voices.get(inp.voice,{}).get("id",inp.voice)
    work=Path(out_dir)/f"reel_{int(time.time())}"; work.mkdir(parents=True,exist_ok=True)
    progress("Writing detailed script..."); scenes=generate_script(inp,cfg)
    for sc in scenes:
        progress(f"Scene {sc.idx+1}/{len(scenes)}: voice-over")
        sc.audio_path=str(work/f"scene{sc.idx:02d}.mp3")
        sc.audio_seconds,sc.words=synthesize(sc.narration,voice_id,inp.voice_rate,sc.audio_path)
        progress(f"Scene {sc.idx+1}/{len(scenes)}: visuals"); sc.visual_path=make_visual(sc,cfg,work)
    progress("Assembling reel..."); final=work/"reel.mp4"
    assemble(scenes,work,final,cfg,captions=inp.captions,music=inp.music_path)
    (work/"script.txt").write_text("\n\n".join(f"[{s.idx+1}] {s.narration}\n  visual: {s.visual_prompt}" for s in scenes),encoding="utf-8")
    progress("Done"); return final
