from reelmaker.schema import ReelInput,Scene,WordTiming
from reelmaker.script import _offline
from reelmaker.captions import build_ass

def test_offline_script_covers_details():
    _,pairs=_offline(ReelInput(title="Topic",details="First. Second. Third."),2)
    joined=" ".join(x[0] for x in pairs)
    assert "First" in joined and "Third" in joined

def test_caption_timing_format():
    scene=Scene(0,"hello","shot",words=[WordTiming("hello",0,.5)])
    assert "Dialogue: 0,0:00:00.00" in build_ass([scene],[0],720,1280)
