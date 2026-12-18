import subprocess
from pathlib import Path
from .captions import build_ass
from .tts import audio_seconds
IMG={".jpg",".jpeg",".png",".webp"}
def _run(cmd,cwd=None):
    r=subprocess.run(cmd,capture_output=True,text=True,cwd=cwd)
    if r.returncode: raise RuntimeError(r.stderr[-1500:])
def render_scene(sc,out,w,h,fps,gap):
    dur=sc.audio_seconds+gap; vis=Path(sc.visual_path)
    if vis.suffix.lower() in IMG:
        frames=int(dur*fps)+1
        vf=f"scale={w*2}:{h*2}:force_original_aspect_ratio=increase,crop={w*2}:{h*2},zoompan=z='min(zoom+0.0006,1.2)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={w}x{h}:fps={fps},format=yuv420p"
        vin=["-loop","1","-i",str(vis)]
    else:
        clip=audio_seconds(str(vis)); slow=f"setpts={dur/clip:.4f}*PTS," if 1<dur/clip<=1.6 else ""
        vf=f"{slow}scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},fps={fps},format=yuv420p"; vin=["-stream_loop","-1","-i",str(vis)]
    _run(["ffmpeg","-y","-v","error",*vin,"-i",sc.audio_path,"-vf",vf,"-af","apad","-t",f"{dur:.3f}","-c:v","libx264","-preset","veryfast","-crf","20","-r",str(fps),"-c:a","aac","-ar","44100","-ac","2",str(out)])
    return dur
def assemble(scenes,workdir,final,cfg,captions=True,music=""):
    v=cfg["video"]; w,h,fps,gap=v["width"],v["height"],v["fps"],v["scene_gap_seconds"]
    parts=[]; offsets=[]; t=0.0
    for sc in scenes:
        p=workdir/f"seg{sc.idx:02d}.mp4"; offsets.append(t); t+=render_scene(sc,p,w,h,fps,gap); parts.append(p)
    lst=workdir/"list.txt"; lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts))
    joined=workdir/"joined.mp4"; _run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i",str(lst),"-c","copy",str(joined)])
    cmd=["ffmpeg","-y","-v","error","-i","joined.mp4"]; vf=[]
    if captions:
        (workdir/"captions.ass").write_text(build_ass(scenes,offsets,w,h),encoding="utf-8"); vf=["-vf","ass=captions.ass"]
    if music:
        cmd += ["-stream_loop","-1","-i",str(Path(music).resolve()),"-filter_complex","[1:a]volume=0.10[m];[0:a][m]amix=inputs=2:duration=first:dropout_transition=0[a]","-map","0:v","-map","[a]"]
    cmd += [*vf,"-c:v","libx264","-preset","veryfast","-crf","20","-c:a","aac","-shortest",str(final.resolve())]
    _run(cmd,cwd=str(workdir)); return final
