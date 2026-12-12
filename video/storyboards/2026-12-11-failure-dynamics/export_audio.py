#!/usr/bin/env python3
"""导出第 2 集《失败的临界点》全片 24 句配音 + 卡点音效时间轴至 audio.json，
供 GitHub Actions preview.yml 调用 tools/mix_audio.py 做整段无损混音。
与 src/vibe/episodes/failure-dynamics/timelineData.ts & sfxData.ts 逐帧一致。
"""
import json
import math
from pathlib import Path

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent.parent
VOICE = json.loads((VIDEO / "public/voice/2026-12-11-failure-dynamics/voice.json").read_text(encoding="utf-8"))

FPS = 30
VOICE_DIR = "voice/2026-12-11-failure-dynamics"
EXTRA_TAIL_SEC = {1: 0.2, 5: 0.22, 7: 0.22, 11: 0.22, 15: 0.2, 20: 0.35, 23: 0.2, 24: 1.8}

shots = {}
voice_cues = []
cursor = 0

for ln in VOICE["lines"]:
    i = ln["i"]
    lead = 3 if i == 1 else 2
    gap = EXTRA_TAIL_SEC.get(i, 0.12)
    v_frames = math.ceil(ln["dur"] * FPS)
    t_frames = round(gap * FPS)
    dur_frames = lead + v_frames + t_frames
    g_voice = cursor + lead
    shots[i] = {"start": cursor, "dur": dur_frames}
    voice_cues.append({
        "src": f"{VOICE_DIR}/{ln['file']}",
        "at": round(g_voice / FPS, 3),
        "dur": ln["dur"],
        "text": ln["say"],
        "volume": 1.0,
    })
    cursor += dur_frames

total_frames = cursor
sfx_cues = []


def add(shot_id: int, off_sec: float, src: str, vol: float, note: str):
    f = max(0, shots[shot_id]["start"] + round(off_sec * FPS))
    sfx_cues.append({"src": src, "at": round(f / FPS, 3), "volume": vol, "note": note})


add(1, 0.05, "sfx/impact.mp3", 0.78, "开场名言登场")
add(1, 1.15, "sfx/slam.mp3", 0.85, "红斜杠一刀劈碎名言")
add(2, 0.0, "sfx/whip.mp3", 0.52, "切入双轨赛跑")
for idx, t in enumerate([0.5, 0.9, 1.3, 1.7, 2.1], 1):
    add(2, t, "sfx/tick.mp3", 0.45, f"连败红叉 #{idx}")
add(2, 2.8, "sfx/ai100/flash.mp3", 0.75, "上轨第6次金色翻盘")
add(3, 0.0, "sfx/whip.mp3", 0.52, "切入Nature样本数据")
add(3, 0.8, "sfx/ding.mp3", 0.62, "776,721定格")
add(3, 2.3, "sfx/ding.mp3", 0.62, "58,111定格")
add(4, 0.0, "sfx/pop.mp3", 0.55, "切入双柱对比")
add(4, 1.7, "sfx/slam.mp3", 0.68, "双柱咔哒齐平")
add(5, 0.0, "sfx/whip.mp3", 0.58, "切入极简问号标靶")
add(6, 0.0, "sfx/ai100/whoosh.mp3", 0.55, "放大推进至TRY #02")
add(6, 1.6, "sfx/impact.mp3", 0.78, "TRY #02 轨迹撕裂分叉")
add(7, 0.0, "sfx/rise.mp3", 0.62, "激光临界线扫过")
add(7, 1.2, "sfx/ai100/flash.mp3", 0.72, "临界点激光点亮")
add(8, 0.0, "sfx/whip.mp3", 0.5, "切入泥潭警告区")
add(8, 0.8, "sfx/slam.mp3", 0.68, "ERROR 01 砸出")
add(8, 1.5, "sfx/slam.mp3", 0.68, "ERROR 02 砸出")
add(9, 0.0, "sfx/pop.mp3", 0.52, "4块积木入场")
add(9, 1.6, "sfx/slam.mp3", 0.8, "整排砸碎清零")
add(10, 0.0, "sfx/tick.mp3", 0.55, "30%闪红归零")
add(10, 1.3, "sfx/tick.mp3", 0.55, "25%闪红归零")
add(11, 0.0, "sfx/whip.mp3", 0.55, "切入精密换件")
add(11, 1.3, "sfx/pop.mp3", 0.62, "锁定3块亮金底子")
add(11, 2.2, "sfx/ding.mp3", 0.78, "抽换红块总分飙升85%")
add(12, 0.0, "sfx/whip.mp3", 0.58, "横滑切出间隔时间秒表")
add(12, 1.5, "sfx/tick.mp3", 0.55, "秒表走针重音")
add(13, 0.4, "sfx/tick.mp3", 0.5, "1个月")
add(13, 1.4, "sfx/tick.mp3", 0.5, "4个月")
add(13, 2.5, "sfx/slam.mp3", 0.62, "1年熄火")
add(14, 0.0, "sfx/whip.mp3", 0.55, "切入亮金压缩连击")
for idx, t in enumerate([0.5, 1.1, 1.6, 2.0], 1):
    add(14, t, "sfx/pop.mp3", 0.55 + (idx - 1) * 0.05, f"加速出手 #{idx}")
add(14, 2.35, "sfx/impact.mp3", 0.82, "高速撞击靶心爆发")
add(15, 0.0, "sfx/pop.mp3", 0.55, "切入70%复用效率对比")
add(15, 1.4, "sfx/ding.mp3", 0.65, "30%耗时优势亮起")
add(16, 0.0, "sfx/ai100/whoosh.mp3", 0.58, "2x2坐标轴高速拼合")
add(17, 0.05, "sfx/slam.mp3", 0.62, "左下溃败区红灯")
add(18, 0.05, "sfx/tick.mp3", 0.6, "右下盲目折腾蓝灯")
add(19, 0.05, "sfx/tick.mp3", 0.6, "左上完美主义黄灯")
add(20, 0.05, "sfx/ding.mp3", 0.78, "右上翻盘区金光锁定")
add(20, 0.3, "sfx/designed-body/shimmer.mp3", 0.58, "翻盘区冲破临界线")
add(21, 0.0, "sfx/whip.mp3", 0.55, "切入极简大字")
add(21, 0.9, "sfx/slam.mp3", 0.72, "一刀划掉再熬一次")
add(22, 0.0, "sfx/pop.mp3", 0.55, "切入双仪表盘")
add(22, 1.3, "sfx/ding.mp3", 0.65, "复用率UP")
add(22, 2.4, "sfx/ding.mp3", 0.68, "出手间隔DOWN")
add(23, 0.05, "sfx/impact.mp3", 0.78, "第一行金句落槌")
add(24, 0.15, "sfx/designed-body/shimmer.mp3", 0.78, "终极金句与临界线冲顶")
add(24, 1.8, "sfx/ding.mp3", 0.66, "终极余韵")

sfx_cues.sort(key=lambda x: x["at"])

out = {
    "id": "2026-12-11-failure-dynamics",
    "title": "为什么有人连败十次突然翻盘，有人却败了一辈子？",
    "fps": FPS,
    "totalFrames": total_frames,
    "shots": [{"n": 1, "config": {"duration": round(total_frames / FPS, 4)}}],
    "audio": {"mode": "voice", "voice": voice_cues, "sfx": sfx_cues, "subtitles": True},
}

out_path = HERE / "audio.json"
out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"✓ {out_path.name}: {total_frames} 帧 ({total_frames / FPS:.2f} 秒), {len(voice_cues)} 句配音, {len(sfx_cues)} 处卡点音效")
