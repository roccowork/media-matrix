// 《天才不是一种人，是一段时间》V2（2D 深色仪器风）全片时间轴与 35 句配音精准对齐数据
// 直接读取 public/voice/2026-11-17-hot-streak/voice.json，保证每一句旁白、字幕、画面动效严丝合缝同步
import voiceRaw from "../../../../public/voice/2026-11-17-hot-streak/voice.json";

export const HOT_STREAK_FPS = 30;
export const VOICE_DIR = "voice/2026-11-17-hot-streak";

type RawVoiceLine = {
  i: number;
  say: string;
  file: string;
  dur: number;
};

// 每句旁白的字幕琥珀金高亮关键词（提升可读性与信息节奏）
const HIGHLIGHTS: Record<number, string> = {
  1: "摊开",
  2: "大部分日子是暗的",
  3: "四五年，突然亮了",
  4: "一件比一件好",
  5: "天才",
  6: "一段时间",
  7: "两万多名科学家",
  8: "普通人",
  9: "AI 读完",
  10: "高光期",
  11: "平均四五年",
  12: "几乎是随机的",
  13: "刚入行",
  14: "我是不是天才",
  15: "你接不接得住",
  16: "同一个前兆",
  17: "乱试",
  18: "东一榔头西一棒子",
  19: "不专一、瞎折腾",
  20: "收",
  21: "同一个方向",
  22: "高光期就来了",
  23: "缺一不可",
  24: "起跑线上热身",
  25: "挖错了地方",
  26: "先试、再收",
  27: "你在哪一格",
  28: "还在原地",
  29: "挑一个方向",
  30: "挖错了坑",
  31: "可能就在前面",
  32: "还没有答案",
  33: "至少我们知道了",
  34: "不是一种人",
  35: "被你自己接住的那四五年",
};

// 按叙事逻辑划分为 7 幕（每幕内包含连续的配音句子，句间留自然呼吸气口）
export type ActSpec = {
  id: string;
  name: string;
  lineIds: number[];
  leadSec: number; // 幕首留白（让画面先入场）
  gapSec: number; // 句间呼吸气口
  tailSec: number; // 幕尾缓冲
};

export const ACT_SPECS: ActSpec[] = [
  { id: "act1", name: "01-钩子与人生时间轴", lineIds: [1, 2, 3, 4, 5, 6], leadSec: 0.55, gapSec: 0.48, tailSec: 0.9 },
  { id: "act2", name: "02-两万样本热力证据", lineIds: [7, 8, 9, 10, 11, 12, 13], leadSec: 0.5, gapSec: 0.48, tailSec: 0.85 },
  { id: "act3", name: "03-转折与爆发前兆", lineIds: [14, 15, 16], leadSec: 0.5, gapSec: 0.52, tailSec: 0.75 },
  { id: "act4", name: "04-先乱试再收拢", lineIds: [17, 18, 19, 20, 21, 22], leadSec: 0.45, gapSec: 0.5, tailSec: 1.0 },
  { id: "act5", name: "05-三栏对比缺一不可", lineIds: [23, 24, 25, 26], leadSec: 0.45, gapSec: 0.48, tailSec: 0.85 },
  { id: "act6", name: "06-2x2行动自测象限", lineIds: [27, 28, 29, 30, 31], leadSec: 0.45, gapSec: 0.5, tailSec: 1.1 },
  { id: "act7", name: "07-沙漏与首尾回环金句", lineIds: [32, 33, 34, 35], leadSec: 0.5, gapSec: 0.55, tailSec: 2.8 },
];

export type TimedLine = {
  i: number;
  say: string;
  highlight?: string;
  src: string;
  durSec: number;
  // 相对所在幕起点的帧数
  localStartFrame: number;
  localEndFrame: number;
  // 相对全片起点的秒数和帧数
  globalStartSec: number;
  globalEndSec: number;
  globalStartFrame: number;
  globalEndFrame: number;
};

export type TimedAct = ActSpec & {
  startFrame: number;
  durationInFrames: number;
  durationSec: number;
  lines: TimedLine[];
};

const rawMap = new Map<number, RawVoiceLine>(
  (voiceRaw.lines as RawVoiceLine[]).map((l) => [l.i, l])
);

// 预先计算好全部 7 幕和 35 句的确定性时间轴（TransitionSeries 转场重叠帧为 15 帧 = 0.5 秒）
export const TRANSITION_FRAMES = 15;

function buildTimeline(): { acts: TimedAct[]; allLines: TimedLine[]; totalFrames: number } {
  const acts: TimedAct[] = [];
  const allLines: TimedLine[] = [];
  let cursorFrames = 0;

  for (let aIdx = 0; aIdx < ACT_SPECS.length; aIdx++) {
    const spec = ACT_SPECS[aIdx];
    const actStartFrame = cursorFrames;
    let localSec = spec.leadSec;
    const lines: TimedLine[] = [];

    for (const id of spec.lineIds) {
      const raw = rawMap.get(id);
      if (!raw) throw new Error(`Missing voice line #${id}`);
      const localStartFrame = Math.round(localSec * HOT_STREAK_FPS);
      const localEndFrame = Math.round((localSec + raw.dur) * HOT_STREAK_FPS);
      const globalStartFrame = actStartFrame + localStartFrame;
      const globalEndFrame = actStartFrame + localEndFrame;
      const timed: TimedLine = {
        i: raw.i,
        say: raw.say,
        highlight: HIGHLIGHTS[raw.i],
        src: `${VOICE_DIR}/${raw.file}`,
        durSec: raw.dur,
        localStartFrame,
        localEndFrame,
        globalStartSec: Number((globalStartFrame / HOT_STREAK_FPS).toFixed(3)),
        globalEndSec: Number((globalEndFrame / HOT_STREAK_FPS).toFixed(3)),
        globalStartFrame,
        globalEndFrame,
      };
      lines.push(timed);
      allLines.push(timed);
      localSec += raw.dur + spec.gapSec;
    }

    // 最后一句结束后加上 tailSec，非最后一幕额外加上 TRANSITION_FRAMES 确保转场叠化不裁切最后一字
    const extraForTransition = aIdx < ACT_SPECS.length - 1 ? TRANSITION_FRAMES / HOT_STREAK_FPS : 0;
    const totalActSec = localSec - spec.gapSec + spec.tailSec + extraForTransition;
    const durationInFrames = Math.round(totalActSec * HOT_STREAK_FPS);

    acts.push({
      ...spec,
      startFrame: actStartFrame,
      durationInFrames,
      durationSec: Number((durationInFrames / HOT_STREAK_FPS).toFixed(2)),
      lines,
    });

    cursorFrames += durationInFrames - (aIdx < ACT_SPECS.length - 1 ? TRANSITION_FRAMES : 0);
  }

  return { acts, allLines, totalFrames: cursorFrames };
}

export const TIMELINE = buildTimeline();
export const ACT_MAP: Record<string, TimedAct> = Object.fromEntries(
  TIMELINE.acts.map((a) => [a.id, a])
);
export const HOT_STREAK_V2_FRAMES = TIMELINE.totalFrames;

/** 根据幕内当前帧获取当前应显示的旁白字幕 */
export function getActiveSubtitle(act: TimedAct, localFrame: number): { text?: string; highlight?: string } {
  for (let idx = 0; idx < act.lines.length; idx++) {
    const line = act.lines[idx];
    const next = act.lines[idx + 1];
    // 字幕提前 2 帧出现，并在句末保留 10 帧（或到下一句前 2 帧）让阅读更舒适
    const showFrom = Math.max(0, line.localStartFrame - 2);
    const showUntil = next
      ? Math.min(line.localEndFrame + 12, next.localStartFrame - 2)
      : line.localEndFrame + 24;
    if (localFrame >= showFrom && localFrame <= showUntil) {
      return { text: line.say, highlight: line.highlight };
    }
  }
  return {};
}

/** 快捷获取幕内第 n 句（按全片行号 i）的开始帧 */
export function lineStart(act: TimedAct, lineId: number): number {
  return act.lines.find((l) => l.i === lineId)?.localStartFrame ?? 0;
}
