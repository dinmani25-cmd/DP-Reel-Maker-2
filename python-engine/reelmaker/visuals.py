import urllib.parse, requests
from pathlib import Path
from .schema import Scene
def _pollinations_image(prompt,w,h,seed,out):
    url="https://image.pollinations.ai/prompt/"+urllib.parse.quote(prompt)+f"?width={w}&height={h}&seed={seed}&nologo=true"
    r=requests.get(url,timeout=180); r.raise_for_status(); out.write_bytes(r.content); return out
def _placeholder(w,h,out):
    import subprocess
    subprocess.run(["ffmpeg","-y","-v","error","-f","lavfi","-i",f"color=c=0x222244:s={w}x{h}","-frames:v","1",str(out)],check=True); return out
def make_visual(scene,cfg,workdir,seed=7):
    v=cfg["video"]; img=workdir/f"scene{scene.idx:02d}.jpg"
    try: _pollinations_image(scene.visual_prompt,v["width"],v["height"],seed+scene.idx,img)
    except Exception as e:
        print(f"[visuals] image service failed ({e}); using placeholder")
        img=_placeholder(v["width"],v["height"],workdir/f"scene{scene.idx:02d}.png")
    if cfg["visuals"]["provider"]=="local_ltx":
        return str(_ltx_animate(img,scene.visual_prompt,workdir/f"scene{scene.idx:02d}.mp4"))
    return str(img)
_PIPE=None
def _ltx_animate(image_path,prompt,out):
    import torch
    from diffusers import LTXImageToVideoPipeline
    from diffusers.utils import export_to_video,load_image
    global _PIPE
    if _PIPE is None:
        _PIPE=LTXImageToVideoPipeline.from_pretrained("Lightricks/LTX-Video",torch_dtype=torch.bfloat16); _PIPE.enable_model_cpu_offload()
    frames=_PIPE(image=load_image(str(image_path)),prompt=prompt,negative_prompt="blurry, jittery, distorted, text, watermark",width=480,height=704,num_frames=97,num_inference_steps=30).frames[0]
    export_to_video(frames,str(out),fps=24); return out
