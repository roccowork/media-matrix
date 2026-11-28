// 《天才不是一种人，是一段时间》V2 整片音频与卡点音效清单（与 timelineData 共享精确帧号）
import { ACT_MAP, HOT_STREAK_FPS, TIMELINE, lineStart } from "./timelineData";

export type SfxCue = {
  src: string;
  frame: number;
  atSec: number;
  volume: number;
  note: string;
};

function buildSfxCues(): SfxCue[] {
  const fps = HOT_STREAK_FPS;
  const cues: SfxCue[] = [];

  const add = (actId: string, localFrame: number, src: string, volume: number, note: string) => {
    const act = ACT_MAP[actId];
    const globalFrame = Math.max(0, act.startFrame + Math.round(localFrame));
    cues.push({
      src,
      frame: globalFrame,
      atSec: Number((globalFrame / fps).toFixed(3)),
      volume,
      note,
    });
  };

  // 第 1 幕：钩子与时间轴
  const a1 = ACT_MAP.act1;
  add("act1", lineStart(a1, 3) + 0.5 * fps, "sfx/ai100/flash.mp3", 0.78, "高光期骤然点燃");
  [0.1, 0.65, 1.25, 1.85].forEach((off, idx) =>
    add("act1", lineStart(a1, 4) + off * fps, "sfx/pop.mp3", 0.55, `代表作卡片 ${idx + 1} 弹出`)
  );
  add("act1", lineStart(a1, 5), "sfx/ding.mp3", 0.62, "「天才？」标签出现");
  add("act1", lineStart(a1, 6), "sfx/impact.mp3", 0.78, "核心大标题翻转定格");

  // 第 2 幕：大样本热力矩阵
  const a2 = ACT_MAP.act2;
  add("act2", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第2幕");
  add("act2", lineStart(a2, 9), "sfx/designed-body/shimmer.mp3", 0.65, "AI 深度学习扫描光幕");
  [0, 0.65, 1.3].forEach((off, idx) =>
    add("act2", lineStart(a2, 10) + off * fps, "sfx/tick.mp3", 0.48, `高光热力段批量点燃 ${idx + 1}`)
  );
  add("act2", lineStart(a2, 13), "sfx/ding.mp3", 0.66, "早发/晚成对照高亮");

  // 第 3 幕：转折回到你自己
  const a3 = ACT_MAP.act3;
  add("act3", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第3幕");
  add("act3", lineStart(a3, 14) + 0.8 * fps, "sfx/slam.mp3", 0.62, "划除伪命题");
  add("act3", lineStart(a3, 15), "sfx/ding.mp3", 0.62, "待点燃高光窗口浮现");
  add("act3", lineStart(a3, 16), "sfx/whip.mp3", 0.68, "倒带锁定前兆区间");

  // 第 4 幕：先乱试再收拢
  const a4 = ACT_MAP.act4;
  add("act4", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第4幕");
  [0.1, 0.55, 1.05, 1.55, 2.05, 2.55].forEach((off, idx) =>
    add("act4", lineStart(a4, 17) + off * fps, "sfx/pop.mp3", 0.48, `探索分支节点 ${idx + 1} 弹出`)
  );
  [0.05, 0.45, 0.85, 1.25].forEach((off, idx) =>
    add("act4", lineStart(a4, 19) + off * fps, "sfx/tick.mp3", 0.52, `外界质疑弹幕 ${idx + 1}`)
  );
  add("act4", lineStart(a4, 20) + 0.3 * fps, "sfx/rise.mp3", 0.74, "所有分支磁吸收拢汇聚");
  add("act4", lineStart(a4, 22), "sfx/impact.mp3", 0.84, "靶心引爆高光期");
  add("act4", lineStart(a4, 22) + 3, "sfx/ai100/flash.mp3", 0.62, "高光光轨展开");

  // 第 5 幕：三栏对比
  const a5 = ACT_MAP.act5;
  add("act5", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第5幕");
  add("act5", lineStart(a5, 24), "sfx/pop.mp3", 0.58, "左卡：只乱试不收");
  add("act5", lineStart(a5, 25), "sfx/slam.mp3", 0.58, "中卡：只死磕不试");
  add("act5", lineStart(a5, 26), "sfx/ding.mp3", 0.72, "右卡：先试再收最佳路径");
  add("act5", lineStart(a5, 26) + 4, "sfx/ai100/flash.mp3", 0.55, "最佳路径高光闪烁");

  // 第 6 幕：2x2 行动自测象限
  const a6 = ACT_MAP.act6;
  add("act6", 0, "sfx/ai100/whoosh.mp3", 0.52, "转场进入第6幕");
  add("act6", lineStart(a6, 28), "sfx/tick.mp3", 0.55, "左下格高亮");
  add("act6", lineStart(a6, 29), "sfx/tick.mp3", 0.55, "右下格高亮");
  add("act6", lineStart(a6, 30), "sfx/slam.mp3", 0.55, "左上格高亮");
  add("act6", lineStart(a6, 31), "sfx/ding.mp3", 0.74, "右上目标象限锁定");
  add("act6", lineStart(a6, 31) + 4, "sfx/designed-body/shimmer.mp3", 0.55, "右上目标象限呼吸发光");

  // 第 7 幕：沙漏与回环金句
  const a7 = ACT_MAP.act7;
  add("act7", 0, "sfx/ai100/whoosh.mp3", 0.5, "转场进入第7幕");
  add("act7", lineStart(a7, 33), "sfx/whip.mp3", 0.52, "回环切回人生时间轴");
  add("act7", lineStart(a7, 34), "sfx/impact.mp3", 0.72, "金句第一行定格");
  add("act7", lineStart(a7, 35), "sfx/designed-body/shimmer.mp3", 0.78, "高光点燃与终极金句");
  add("act7", lineStart(a7, 35) + 6, "sfx/ding.mp3", 0.64, "终极金句落槌余韵");

  return cues.sort((a, b) => a.frame - b.frame);
}

export const SFX_CUES = buildSfxCues();
export const VOICE_CUES = TIMELINE.allLines;
