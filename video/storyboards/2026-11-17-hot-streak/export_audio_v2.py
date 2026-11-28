#!/usr/bin/env python3
"""导出《天才不是一种人，是一段时间》V2（2D 仪器风）全片配音+卡点音效时间轴至 audio_v2.json，
供 GitHub Actions preview.yml 调用 tools/mix_audio.py 做整段无损混音（避免分段渲染接缝断音）。
时间轴算法与 src/vibe/episodes/hot-streak/timelineData.ts & sfxData.ts 逐帧一致。
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent.parent
VOICE = json.loads((VIDEO / "public/voice/2026-11-17-hot-streak/voice.json").read_text(encoding="utf-8"))
RAW_MAP = {x["i"]: x for x in VOICE["lines"]}

FPS = 30
TR = 15
VOICE_DIR = "voice/2026-11-17-hot-streak"

ACT_SPECS = [
    ("act1", [1, 2, 3, 4, 5, 6], 0.55, 0.48, 0.9),
    ("act2", [7, 8, 9, 10, 11, 12, 13], 0.5, 0.48, 0.85),
    ("act3", [14, 15, 16], 0.5, 0.52, 0.75),
    ("act4", [17, 18, 19, 20, 21, 22], 0.45, 0.5, 1.0),
    ("act5", [23, 24, 25, 26], 0.45, 0.48, 0.85),
    ("act6", [27, 28, 29, 30, 31], 0.45, 0.5, 1.1),
    ("act7", [32, 33, 34, 35], 0.5, 0.55, 2.8),
]

acts = {}
voice_cues = []
cursor = 0

for idx, (aid, line_ids, lead, gap, tail) in enumerate(ACT_SPECS):
    act_start = cursor
    local_sec = lead
    lines = {}
    for lid in line_ids:
        r = RAW_MAP[lid]
        ls = round(local_sec * FPS)
        gs = act_start + ls
        lines[lid] = ls
        voice_cues.append({
            "src": f"{VOICE_DIR}/{r['file']}",
            "at": round(gs / FPS, 3),
            "dur": r["dur"],
            "text": r["say"],
            "volume": 1.0,
        })
        local_sec += r["dur"] + gap
    extra_tr = (TR / FPS) if idx < len(ACT_SPECS) - 1 else 0.0
    total_act_sec = local_sec - gap + tail + extra_tr
    dur_frames = round(total_act_sec * FPS)
    acts[aid] = {"start": act_start, "dur": dur_frames, "lines": lines}
    cursor += dur_frames - (TR if idx < len(ACT_SPECS) - 1 else 0)

total_frames = cursor
sfx_cues = []


def add_sfx(aid: str, local_frame: float, src: str, vol: float, note: str):
    gf = max(0, acts[aid]["start"] + round(local_frame))
    sfx_cues.append({"src": src, "at": round(gf / FPS, 3), "volume": vol, "note": note})


ls = lambda aid, lid: acts[aid]["lines"][lid]

# Act 1
add_sfx("act1", ls("act1", 3) + 0.5 * FPS, "sfx/ai100/flash.mp3", 0.78, "高光期骤然点燃")
for i, off in enumerate([0.1, 0.65, 1.25, 1.85], 1):
    add_sfx("act1", ls("act1", 4) + off * FPS, "sfx/pop.mp3", 0.55, f"代表作卡片 {i} 弹出")
add_sfx("act1", ls("act1", 5), "sfx/ding.mp3", 0.62, "天才标签出现")
add_sfx("act1", ls("act1", 6), "sfx/impact.mp3", 0.78, "核心大标题翻转定格")

# Act 2
add_sfx("act2", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第2幕")
add_sfx("act2", ls("act2", 9), "sfx/designed-body/shimmer.mp3", 0.65, "AI 深度学习扫描光幕")
for i, off in enumerate([0, 0.65, 1.3], 1):
    add_sfx("act2", ls("act2", 10) + off * FPS, "sfx/tick.mp3", 0.48, f"高光热力段批量点燃 {i}")
add_sfx("act2", ls("act2", 13), "sfx/ding.mp3", 0.66, "早发/晚成对照高亮")

# Act 3
add_sfx("act3", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第3幕")
add_sfx("act3", ls("act3", 14) + 0.8 * FPS, "sfx/slam.mp3", 0.62, "划除伪命题")
add_sfx("act3", ls("act3", 15), "sfx/ding.mp3", 0.62, "待点燃高光窗口浮现")
add_sfx("act3", ls("act3", 16), "sfx/whip.mp3", 0.68, "倒带锁定前兆区间")

# Act 4
add_sfx("act4", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第4幕")
for i, off in enumerate([0.1, 0.55, 1.05, 1.55, 2.05, 2.55], 1):
    add_sfx("act4", ls("act4", 17) + off * FPS, "sfx/pop.mp3", 0.48, f"探索分支节点 {i} 弹出")
for i, off in enumerate([0.05, 0.45, 0.85, 1.25], 1):
    add_sfx("act4", ls("act4", 19) + off * FPS, "sfx/tick.mp3", 0.52, f"外界质疑弹幕 {i}")
add_sfx("act4", ls("act4", 20) + 0.3 * FPS, "sfx/rise.mp3", 0.74, "所有分支磁吸收拢汇聚")
add_sfx("act4", ls("act4", 22), "sfx/impact.mp3", 0.84, "靶心引爆高光期")
add_sfx("act4", ls("act4", 22) + 3, "sfx/ai100/flash.mp3", 0.62, "高光光轨展开")

# Act 5
add_sfx("act5", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第5幕")
add_sfx("act5", ls("act5", 24), "sfx/pop.mp3", 0.58, "左卡：只乱试不收")
add_sfx("act5", ls("act5", 25), "sfx/slam.mp3", 0.58, "中卡：只死磕不试")
add_sfx("act5", ls("act5", 26), "sfx/ding.mp3", 0.72, "右卡：先试再收最佳路径")
add_sfx("act5", ls("act5", 26) + 4, "sfx/ai100/flash.mp3", 0.55, "最佳路径高光闪烁")

# Act 6
add_sfx("act6", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第6幕")
add_sfx("act6", ls("act6", 28), "sfx/tick.mp3", 0.55, "左下格高亮")
add_sfx("act6", ls("act6", 29), "sfx/tick.mp3", 0.55, "右下格高亮")
add_sfx("act6", ls("act6", 30), "sfx/slam.mp3", 0.55, "左上格高亮")
add_sfx("act6", ls("act6", 31), "sfx/ding.mp3", 0.74, "右上目标象限锁定")
add_sfx("act6", ls("act6", 31) + 4, "sfx/designed-body/shimmer.mp3", 0.55, "右上目标象限呼吸发光")

# Act 7
add_sfx("act7", 0, "sfx/ai100/whoosh.mp3", 0.5, "转场进入第7幕")
add_sfx("act7", ls("act7", 33), "sfx/whip.mp3", 0.52, "回环切回人生时间轴")
add_sfx("act7", ls("act7", 34), "sfx/impact.mp3", 0.72, "金句第一行定格")
add_sfx("act7", ls("act7", 35), "sfx/designed-body/shimmer.mp3", 0.78, "高光点燃与终极金句")
add_sfx("act7", ls("act7", 35) + 6, "sfx/ding.mp3", 0.64, "终极金句落槌余韵")

sfx_cues.sort(key=lambda x: x["at"])

out_data = {
    "id": "2026-11-17-hot-streak-v2",
    "title": "天才不是一种人，是一段时间（2D仪器风）",
    "fps": FPS,
    "totalFrames": total_frames,
    "shots": [{"n": 1, "config": {"duration": round(total_frames / FPS, 4)}}],
    "audio": {
        "mode": "voice",
        "voice": voice_cues,
        "sfx": sfx_cues,
        "subtitles": True,
    },
}

out_path = HERE / "audio_v2.json"
out_path.write_text(json.dumps(out_data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"✓ {out_path.name}: {total_frames} 帧 ({total_frames / FPS:.2f} 秒), {len(voice_cues)} 句配音, {len(sfx_cues)} 处卡点音效")
