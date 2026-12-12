// 第 2 集《失败的临界点》精准快切卡点音效（40+ 处动作对齐，不含 BGM）
import { EP2_FPS, EP2_SHOT_MAP } from "./timelineData";

export type Ep2SfxCue = {
  src: string;
  frame: number;
  atSec: number;
  volume: number;
  note: string;
};

function buildEp2Sfx(): Ep2SfxCue[] {
  const fps = EP2_FPS;
  const cues: Ep2SfxCue[] = [];

  const add = (shotId: number, offsetSec: number, src: string, volume: number, note: string) => {
    const s = EP2_SHOT_MAP[shotId];
    if (!s) return;
    const f = Math.max(0, s.startFrame + Math.round(offsetSec * fps));
    cues.push({ src, frame: f, atSec: Number((f / fps).toFixed(3)), volume, note });
  };

  // 01: 0秒名言劈碎
  add(1, 0.05, "sfx/impact.mp3", 0.78, "开场名言登场");
  add(1, 1.15, "sfx/slam.mp3", 0.85, "红斜杠一刀劈碎名言");

  // 02: 上下双轨连败5次 → 翻盘 vs 出局
  add(2, 0.0, "sfx/whip.mp3", 0.52, "切入双轨赛跑");
  [0.5, 0.9, 1.3, 1.7, 2.1].forEach((t, idx) =>
    add(2, t, "sfx/tick.mp3", 0.45, `连败红叉 #${idx + 1}`)
  );
  add(2, 2.8, "sfx/ai100/flash.mp3", 0.75, "上轨第6次金色翻盘");

  // 03: 77万 & 5.8万跳字
  add(3, 0.0, "sfx/whip.mp3", 0.52, "切入Nature样本数据");
  add(3, 0.8, "sfx/ding.mp3", 0.62, "776,721定格");
  add(3, 2.3, "sfx/ding.mp3", 0.62, "58,111定格");

  // 04: 赢家输家败仗齐平
  add(4, 0.0, "sfx/pop.mp3", 0.55, "切入双柱对比");
  add(4, 1.7, "sfx/slam.mp3", 0.68, "双柱咔哒齐平");

  // 05: 追问标靶
  add(5, 0.0, "sfx/whip.mp3", 0.58, "切入极简问号标靶");

  // 06: 第2次尝试剧烈分叉
  add(6, 0.0, "sfx/ai100/whoosh.mp3", 0.55, "放大推进至TRY #02");
  add(6, 1.6, "sfx/impact.mp3", 0.78, "TRY #02 轨迹撕裂分叉");

  // 07: 相变临界线劈开屏幕
  add(7, 0.0, "sfx/rise.mp3", 0.62, "激光临界线扫过");
  add(7, 1.2, "sfx/ai100/flash.mp3", 0.72, "临界点激光点亮");

  // 08: ERROR 01 & 02 砸出
  add(8, 0.0, "sfx/whip.mp3", 0.5, "切入泥潭警告区");
  add(8, 0.8, "sfx/slam.mp3", 0.68, "ERROR 01 砸出");
  add(8, 1.5, "sfx/slam.mp3", 0.68, "ERROR 02 砸出");

  // 09: 积木全砸归零
  add(9, 0.0, "sfx/pop.mp3", 0.52, "4块积木入场");
  add(9, 1.6, "sfx/slam.mp3", 0.8, "整排砸碎清零");

  // 10: 死循环环形表
  add(10, 0.0, "sfx/tick.mp3", 0.55, "30%闪红归零");
  add(10, 1.3, "sfx/tick.mp3", 0.55, "25%闪红归零");

  // 11: 留对的换错的 → 飙升85%
  add(11, 0.0, "sfx/whip.mp3", 0.55, "切入精密换件");
  add(11, 1.3, "sfx/pop.mp3", 0.62, "锁定3块亮金底子");
  add(11, 2.2, "sfx/ding.mp3", 0.78, "抽换红块总分飙升85%");

  // 12: 倒计时秒表切入
  add(12, 0.0, "sfx/whip.mp3", 0.58, "横滑切出间隔时间秒表");
  add(12, 1.5, "sfx/tick.mp3", 0.55, "秒表走针重音");

  // 13: 暗红拉伸条越拖越长
  add(13, 0.4, "sfx/tick.mp3", 0.5, "1个月");
  add(13, 1.4, "sfx/tick.mp3", 0.5, "4个月");
  add(13, 2.5, "sfx/slam.mp3", 0.62, "1年熄火");

  // 14: 亮金压缩连击条加速撞击
  add(14, 0.0, "sfx/whip.mp3", 0.55, "切入亮金压缩连击");
  [0.5, 1.1, 1.6, 2.0].forEach((t, idx) =>
    add(14, t, "sfx/pop.mp3", 0.55 + idx * 0.05, `加速出手 #${idx + 1}`)
  );
  add(14, 2.35, "sfx/impact.mp3", 0.82, "高速撞击靶心爆发");

  // 15: 左右效率分屏
  add(15, 0.0, "sfx/pop.mp3", 0.55, "切入70%复用效率对比");
  add(15, 1.4, "sfx/ding.mp3", 0.65, "30%耗时优势亮起");

  // 16-20: 2x2 自测矩阵 5 连拍
  add(16, 0.0, "sfx/ai100/whoosh.mp3", 0.58, "2x2坐标轴高速拼合");
  add(17, 0.05, "sfx/slam.mp3", 0.62, "左下溃败区红灯");
  add(18, 0.05, "sfx/tick.mp3", 0.6, "右下盲目折腾蓝灯");
  add(19, 0.05, "sfx/tick.mp3", 0.6, "左上完美主义黄灯");
  add(20, 0.05, "sfx/ding.mp3", 0.78, "右上翻盘区金光锁定");
  add(20, 0.3, "sfx/designed-body/shimmer.mp3", 0.58, "翻盘区冲破临界线");

  // 21: 划掉再熬一次
  add(21, 0.0, "sfx/whip.mp3", 0.55, "切入极简大字");
  add(21, 0.9, "sfx/slam.mp3", 0.72, "一刀划掉再熬一次");

  // 22: 双仪表盘自检
  add(22, 0.0, "sfx/pop.mp3", 0.55, "切入双仪表盘");
  add(22, 1.3, "sfx/ding.mp3", 0.65, "复用率UP");
  add(22, 2.4, "sfx/ding.mp3", 0.68, "出手间隔DOWN");

  // 23-24: 终极金句落槌
  add(23, 0.05, "sfx/impact.mp3", 0.78, "第一行金句落槌");
  add(24, 0.15, "sfx/designed-body/shimmer.mp3", 0.78, "终极金句与临界线冲顶");
  add(24, 1.8, "sfx/ding.mp3", 0.66, "终极余韵");

  return cues.sort((a, b) => a.frame - b.frame);
}

export const EP2_SFX_CUES = buildEp2Sfx();
