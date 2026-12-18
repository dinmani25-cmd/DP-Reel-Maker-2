import asyncio, subprocess
from .schema import WordTiming
def audio_seconds(path):
    out=subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",path],capture_output=True,text=True,check=True).stdout.strip()
    return float(out)
async def _synth(text,voice,rate,path):
    import edge_tts
    comm=edge_tts.Communicate(text,voice,rate=rate,boundary="WordBoundary")
    words=[]
    with open(path,"wb") as f:
        async for chunk in comm.stream():
            if chunk["type"]=="audio": f.write(chunk["data"])
            elif chunk["type"]=="WordBoundary":
                s=chunk["offset"]/1e7; words.append(WordTiming(chunk["text"],s,s+chunk["duration"]/1e7))
    return words
def synthesize(text,voice_id,rate,out_path):
    words=asyncio.run(_synth(text,voice_id,rate,out_path)); dur=audio_seconds(out_path)
    if not words:
        toks=text.split(); step=dur/max(1,len(toks)); words=[WordTiming(t,i*step,(i+1)*step) for i,t in enumerate(toks)]
    return dur,words
