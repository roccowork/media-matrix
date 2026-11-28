// 深色科技 / 仪器风 2D 信息图视觉系统（《方案补充》#37）
// 遵循 remotion-dev/skills 最佳实践：统一安全区、字号层级、固定字体预加载、帧驱动缓动
import { Easing } from "remotion";
import { loadFont as loadNotoSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const noto = loadNotoSC("normal", {
  weights: ["400", "500", "700", "900"],
  ignoreTooManyRequestsWarning: true,
});
const mono = loadJetBrains("normal", {
  weights: ["400", "600", "700"],
  ignoreTooManyRequestsWarning: true,
});
const inter = loadInter("normal", {
  weights: ["400", "600", "700", "800"],
  ignoreTooManyRequestsWarning: true,
});

export const VIBE_FONT = {
  sans: `${inter.fontFamily}, ${noto.fontFamily}, "PingFang SC", "Microsoft YaHei", sans-serif`,
  mono: `${mono.fontFamily}, Consolas, monospace`,
} as const;

export const VIBE_COLOR = {
  // 深炭灰蓝层次（非死黑）
  bgBase: "#060911",
  bgSurface: "#0B1120",
  bgPanel: "rgba(13, 20, 36, 0.82)",
  bgPanelSolid: "#0D1424",
  bgElevated: "rgba(22, 33, 56, 0.78)",

  // 线框与刻度
  border: "rgba(148, 163, 184, 0.16)",
  borderStrong: "rgba(148, 163, 184, 0.30)",
  gridLine: "rgba(148, 163, 184, 0.06)",
  gridDot: "rgba(148, 163, 184, 0.16)",

  // 琥珀金（核心高亮：高光期 / 结论 / 突破）
  gold: "#F5B83D",
  goldLight: "#FFE29A",
  goldDeep: "#D98A16",
  goldSoft: "rgba(245, 184, 61, 0.14)",
  goldGlow: "rgba(245, 184, 61, 0.42)",

  // 仪器冷青（数据 / 探索 / 坐标）
  cyan: "#38BDF8",
  cyanSoft: "rgba(56, 189, 248, 0.14)",
  cyanGlow: "rgba(56, 189, 248, 0.36)",

  // 警示橙红（死磕误区 / 风险）
  coral: "#FB7185",
  coralSoft: "rgba(251, 113, 133, 0.13)",

  // 文本层级
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  textMuted: "#64748B",
} as const;

// 1920x1080 安全区与排版基准（遵循 video-layout.md）
export const VIBE_LAYOUT = {
  width: 1920,
  height: 1080,
  padX: 120,
  headerTop: 46,
  contentTop: 118,
  subtitleBottom: 44,
  contentBottom: 152,
} as const;

export const VIBE_EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  snappy: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

export const VIBE_SPRING = {
  smooth: { damping: 22, stiffness: 160, mass: 0.9 },
  snappy: { damping: 18, stiffness: 220, mass: 0.75 },
  gentle: { damping: 28, stiffness: 110, mass: 1.0 },
} as const;
