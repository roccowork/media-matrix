// 《成功的科学 · 第 2 集：失败的临界点》24 镜快切时间轴数据
// 严格遵循 2026-12-11 快切铁律：一句一镜（24 镜）、极紧气口 0.12s（仅核心转折 0.25s）、0 秒起手
import voiceRaw from "../../../../public/voice/2026-12-11-failure-dynamics/voice.json";

export const EP2_FPS = 30;
export const EP2_VOICE_DIR = "voice/2026-12-11-failure-dynamics";

type RawVoiceLine = {
  i: number;
  say: string;
  file: string;
  dur: number;
};

// 每句旁白的琥珀金高亮关键词
const HIGHLIGHTS: Record<number, string> = {
  1: "骗你最狠",
  2: "突然翻盘",
  3: "七十七万份",
  4: "几乎一样多",
  5: "谁更能扛",
  6: "第二次尝试",
  7: "失败的临界点",
  8: "两个致命错误",
  9: "全砸了重来",
  10: "第一回的学费",
  11: "留对的，换错的",
  12: "间隔时间",
  13: "越拖越长",
  14: "一次比一次短",
  15: "七成的底子",
  16: "测出自己的结局",
  17: "溃败区",
  18: "盲目折腾",
  19: "完美主义陷阱",
  20: "翻盘区",
  21: "再熬一次",
  22: "间隔有没有变短",
  23: "从来不会",
  24: "成功的临界点",
};

// 重点转折句后略微多留一点点重音呼吸，其余一律 0.12s 紧凑连珠炮咬合
const EXTRA_TAIL_SEC: Record<number, number> = {
  1: 0.2,
  5: 0.22,
  7: 0.22,
  11: 0.22,
  15: 0.2,
  20: 0.35,
  23: 0.2,
  24: 1.8, // 片尾终极金句留白供截图
};

export type Ep2Shot = {
  i: number;
  say: string;
  highlight?: string;
  src: string;
  durSec: number;
  startFrame: number;
  durationInFrames: number;
  voiceOffsetFrames: number;
  globalVoiceStartFrame: number;
  globalVoiceStartSec: number;
};

function buildEp2Timeline(): { shots: Ep2Shot[]; totalFrames: number } {
  const lines = voiceRaw.lines as RawVoiceLine[];
  const shots: Ep2Shot[] = [];
  let cursor = 0;

  for (const ln of lines) {
    const leadFrames = ln.i === 1 ? 3 : 2; // 0.07~0.1s 极速起手，拒绝拖沓
    const gapSec = EXTRA_TAIL_SEC[ln.i] ?? 0.12;
    const voiceFrames = Math.ceil(ln.dur * EP2_FPS);
    const tailFrames = Math.round(gapSec * EP2_FPS);
    const durationInFrames = leadFrames + voiceFrames + tailFrames;
    const globalVoiceStartFrame = cursor + leadFrames;

    shots.push({
      i: ln.i,
      say: ln.say,
      highlight: HIGHLIGHTS[ln.i],
      src: `${EP2_VOICE_DIR}/${ln.file}`,
      durSec: ln.dur,
      startFrame: cursor,
      durationInFrames,
      voiceOffsetFrames: leadFrames,
      globalVoiceStartFrame,
      globalVoiceStartSec: Number((globalVoiceStartFrame / EP2_FPS).toFixed(3)),
    });

    cursor += durationInFrames;
  }

  return { shots, totalFrames: cursor };
}

export const EP2_TIMELINE = buildEp2Timeline();
export const EP2_SHOTS = EP2_TIMELINE.shots;
export const EP2_TOTAL_FRAMES = EP2_TIMELINE.totalFrames;
export const EP2_SHOT_MAP: Record<number, Ep2Shot> = Object.fromEntries(
  EP2_SHOTS.map((s) => [s.i, s])
);
