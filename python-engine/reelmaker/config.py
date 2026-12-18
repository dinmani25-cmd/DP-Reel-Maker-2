import os, yaml
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    with open(os.path.join(ROOT, "config", name), encoding="utf-8") as f: return yaml.safe_load(f) or {}
def settings():
    s = load("settings.yaml")
    s["llm"]["base_url"] = os.getenv("LLM_BASE_URL", s["llm"]["base_url"])
    s["llm"]["model"] = os.getenv("LLM_MODEL", s["llm"]["model"])
    s["llm"]["api_key"] = os.getenv("LLM_API_KEY", s["llm"].get("api_key", ""))
    return s
def voices(): return load("voices.yaml")["voices"]
