from .schema import Scene
HEADER="""[Script Info]\nScriptType: v4.00+\nPlayResX: {w}\nPlayResY: {h}\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\nStyle: Default,DejaVu Sans,64,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,5,1,2,50,50,260,1\n\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n"""
def _t(sec):
    cs=int(round(sec*100)); return f"{cs//360000}:{cs//6000%60:02d}:{cs//100%60:02d}.{cs%100:02d}"
def build_ass(scenes,offsets,w,h,per_line=4):
    out=[HEADER.format(w=w,h=h)]
    for sc,off in zip(scenes,offsets):
        for i in range(0,len(sc.words),per_line):
            grp=sc.words[i:i+per_line]; txt=" ".join(x.word for x in grp).replace("{","(").replace("}",")")
            nxt=sc.words[i+per_line].start if i+per_line<len(sc.words) else grp[-1].end
            out.append(f"Dialogue: 0,{_t(off+grp[0].start)},{_t(off+nxt)},Default,,0,0,0,,{txt}")
    return "\n".join(out)+"\n"
