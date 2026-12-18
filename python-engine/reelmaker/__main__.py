import argparse
from .schema import ReelInput
from .pipeline import run
p=argparse.ArgumentParser(prog="reelmaker")
p.add_argument("--title",required=True)
p.add_argument("--details",required=True,help="Text or @file.txt")
p.add_argument("--voice",default="Default (Aria, free)")
p.add_argument("--seconds",type=int,default=30)
p.add_argument("--music",default="")
a=p.parse_args()
details=open(a.details[1:],encoding="utf-8").read() if a.details.startswith("@") else a.details
print(run(ReelInput(title=a.title,details=details,voice=a.voice,target_seconds=a.seconds,music_path=a.music),progress=print))
