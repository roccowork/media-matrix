// 深色科技 / 仪器风统一舞台底座 + 顶部眉标 + 底部精排版字幕条
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { VIBE_COLOR, VIBE_FONT, VIBE_LAYOUT } from "./theme";

export type Stage2DProps = {
  /** 左上角系列与章节标识，如 "EP.01 · 钩子" */
  kicker?: string;
  /** 右上角来源或仪器编码，如 "LIU ET AL. · NATURE 2018" */
  badge?: string;
  /** 主氛围光偏置，让不同镜头有细微情绪变化 */
  accent?: "gold" | "cyan" | "balanced";
  /** 底部旁白字幕（与主标题严格区分、绝不重复） */
  subtitle?: string;
  /** 字幕中需要用琥珀金高亮的关键词 */
  subtitleHighlight?: string;
  children: React.ReactNode;
};

/** 仅在背景上叠加极轻的仪器网格和柔和氛围光，保证主体 100% 清晰可读 */
const AmbientBackdrop: React.FC<{ accent: "gold" | "cyan" | "balanced" }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const breathe = Math.sin((frame / fps) * 0.9) * 0.04;

  const goldOpacity = (accent === "gold" ? 0.16 : accent === "balanced" ? 0.11 : 0.06) + breathe * 0.5;
  const cyanOpacity = (accent === "cyan" ? 0.14 : accent === "balanced" ? 0.09 : 0.06) - breathe * 0.3;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {/* 深炭蓝基色径向底 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 85% 70% at 50% 30%, #0E172A 0%, ${VIBE_COLOR.bgBase} 70%, #03050A 100%)`,
        }}
      />

      {/* 左上/中上柔和琥珀金主氛围光 */}
      <div
        style={{
          position: "absolute",
          left: "18%",
          top: "-12%",
          width: 1120,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 184, 61, ${goldOpacity.toFixed(3)}) 0%, transparent 68%)`,
        }}
      />

      {/* 右下柔和冷青补光 */}
      <div
        style={{
          position: "absolute",
          right: "-8%",
          bottom: "-18%",
          width: 980,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(56, 189, 248, ${cyanOpacity.toFixed(3)}) 0%, transparent 68%)`,
        }}
      />

      {/* 精密仪器细网格（60px 栅格，边缘自然渐隐） */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${VIBE_COLOR.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${VIBE_COLOR.gridLine} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 82% 76% at 50% 48%, black 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 82% 76% at 50% 48%, black 35%, transparent 100%)",
        }}
      />

      {/* 交叉点微尘点阵（每 120px 一个微小仪器十字点） */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${VIBE_COLOR.gridDot} 1.2px, transparent 1.2px)`,
          backgroundSize: "120px 120px",
          opacity: 0.7,
          maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 95%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 95%)",
        }}
      />

      {/* 极轻四周暗角，把视线锁回画面中心 */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 78% 74% at 50% 48%, transparent 55%, rgba(2, 4, 9, 0.65) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** 底部精排版旁白字幕条（固定安全区，与顶部/画面主标题严格解耦） */
const SubtitleBar: React.FC<{ text: string; highlight?: string }> = ({ text, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0.12 * fps, 0.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0.12 * fps, 0.52 * fps], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let content: React.ReactNode = text;
  if (highlight && text.includes(highlight)) {
    const parts = text.split(highlight);
    content = (
      <>
        {parts[0]}
        <span style={{ color: VIBE_COLOR.goldLight, fontWeight: 700 }}>{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: VIBE_LAYOUT.padX,
        right: VIBE_LAYOUT.padX,
        bottom: VIBE_LAYOUT.subtitleBottom,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        translate: `0px ${translateY}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "13px 30px",
          borderRadius: 999,
          background: "rgba(6, 10, 19, 0.82)",
          border: `1px solid ${VIBE_COLOR.borderStrong}`,
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          fontFamily: VIBE_FONT.sans,
          fontSize: 34,
          fontWeight: 500,
          letterSpacing: "0.03em",
          color: VIBE_COLOR.textPrimary,
          lineHeight: 1.35,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: VIBE_COLOR.gold,
            boxShadow: `0 0 10px ${VIBE_COLOR.gold}`,
            flexShrink: 0,
          }}
        />
        <span>{content}</span>
      </div>
    </div>
  );
};

export const Stage2D: React.FC<Stage2DProps> = ({
  kicker = "SCIENCE OF SUCCESS · EP.01",
  badge = "HOT STREAK MODEL",
  accent = "balanced",
  subtitle,
  subtitleHighlight,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: VIBE_COLOR.bgBase,
        fontFamily: VIBE_FONT.sans,
        color: VIBE_COLOR.textPrimary,
        overflow: "hidden",
      }}
    >
      <AmbientBackdrop accent={accent} />

      {/* 顶部仪器眉标栏 */}
      <div
        style={{
          position: "absolute",
          top: VIBE_LAYOUT.headerTop,
          left: VIBE_LAYOUT.padX,
          right: VIBE_LAYOUT.padX,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              background: VIBE_COLOR.gold,
              boxShadow: `0 0 12px ${VIBE_COLOR.goldGlow}`,
            }}
          />
          <span
            style={{
              fontFamily: VIBE_FONT.mono,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: VIBE_COLOR.textSecondary,
              textTransform: "uppercase",
            }}
          >
            {kicker}
          </span>
        </div>

        <div
          style={{
            padding: "6px 16px",
            borderRadius: 999,
            border: `1px solid ${VIBE_COLOR.border}`,
            background: "rgba(11, 17, 32, 0.72)",
            fontFamily: VIBE_FONT.mono,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: VIBE_COLOR.cyan,
          }}
        >
          {badge}
        </div>
      </div>

      {/* 四角极细仪器定位角标 */}
      {[
        { top: 30, left: 30, bt: true, bl: true },
        { top: 30, right: 30, bt: true, br: true },
        { bottom: 30, left: 30, bb: true, bl: true },
        { bottom: 30, right: 30, bb: true, br: true },
      ].map((c, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            width: 18,
            height: 18,
            top: c.top,
            bottom: c.bottom,
            left: c.left,
            right: c.right,
            borderTop: c.bt ? `1.5px solid ${VIBE_COLOR.borderStrong}` : undefined,
            borderBottom: c.bb ? `1.5px solid ${VIBE_COLOR.borderStrong}` : undefined,
            borderLeft: c.bl ? `1.5px solid ${VIBE_COLOR.borderStrong}` : undefined,
            borderRight: c.br ? `1.5px solid ${VIBE_COLOR.borderStrong}` : undefined,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* 主体内容安全区 */}
      <div
        style={{
          position: "absolute",
          top: VIBE_LAYOUT.contentTop,
          bottom: VIBE_LAYOUT.contentBottom,
          left: VIBE_LAYOUT.padX,
          right: VIBE_LAYOUT.padX,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>

      {subtitle && <SubtitleBar text={subtitle} highlight={subtitleHighlight} />}
    </AbsoluteFill>
  );
};
