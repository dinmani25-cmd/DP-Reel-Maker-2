import json, re, requests
from .schema import Scene

SYSTEM = "You write narrated short-form vertical video scripts. Reply with JSON only."
PROMPT = """Topic: {title}\nUser details (cover ALL details):\n{details}\nWrite about {words} words in {n} scenes. Use a strong hook, concrete narration, short spoken sentences and a satisfying close. Language: {language}. Return JSON: {{\"character_sheet\":\"consistent subject description\",\"scenes\":[{{\"narration\":\"...\",\"visual_prompt\":\"English shot description\"}}]}}"""

def _offline(inp, n):
    parts = [s.strip() for s in re.split(r"(?<=[.!?।])\s+|\n+", inp.details) if s.strip()] or [inp.title]
    n = max(1, min(n, len(parts)))
    size = (len(parts)+n-1)//n
    groups = [" ".join(parts[i:i+size]) for i in range(0, len(parts), size)]
    groups[0] = f"{inp.title}. " + groups[0]
    return inp.title, [(g,g) for g in groups]

def generate_script(inp, cfg):
    words = int(inp.target_seconds * cfg.get("words_per_second", 2.4))
    n = max(3, round(inp.target_seconds / cfg.get("seconds_per_scene", 5)))
    try:
        llm = cfg["llm"]; headers={"Content-Type":"application/json"}
        if llm.get("api_key"): headers["Authorization"]="Bearer "+llm["api_key"]
        body={"model":llm["model"],"temperature":0.7,"messages":[{"role":"system","content":SYSTEM},{"role":"user","content":PROMPT.format(title=inp.title,details=inp.details,words=words,n=n,language=inp.language)}]}
        res=requests.post(llm["base_url"].rstrip("/")+"/chat/completions",json=body,headers=headers,timeout=llm.get("timeout",120)); res.raise_for_status()
        raw=res.json()["choices"][0]["message"]["content"]; data=json.loads(re.search(r"\{.*\}",raw,re.S).group(0))
        sheet=data.get("character_sheet",""); pairs=[(x["narration"],x["visual_prompt"]) for x in data["scenes"] if x.get("narration")]
        if not pairs: raise ValueError("Empty script")
    except Exception as e:
        print(f"[script] Local LLM unavailable ({e}); using offline fallback")
        sheet,pairs=_offline(inp,n)
    return [Scene(i,a.strip(),f"{b}. {sheet}. {inp.style}. vertical 9:16, no text, no watermark") for i,(a,b) in enumerate(pairs)]
