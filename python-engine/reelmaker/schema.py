from dataclasses import dataclass, field, asdict
from typing import List

@dataclass
class ReelInput:
    title: str
    details: str
    language: str = "en"
    voice: str = "Default (Aria, free)"
    voice_rate: str = "+0%"
    target_seconds: int = 30
    style: str = "3D animated, cinematic soft lighting, shallow depth of field"
    captions: bool = True
    music_path: str = ""
    def to_dict(self): return asdict(self)

@dataclass
class WordTiming:
    word: str
    start: float
    end: float

@dataclass
class Scene:
    idx: int
    narration: str
    visual_prompt: str
    audio_path: str = ""
    audio_seconds: float = 0.0
    visual_path: str = ""
    words: List[WordTiming] = field(default_factory=list)
