// 第 3 幕：转折回到你自己 + 倒带锁定「爆发前兆区间」（第 14–16 句）
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MagnifyingGlass, MapPin, Lightning } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

export const Act3Pivot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act3;
  const sub = getActiveSubtitle(act, frame);

  const f14 = lineStart(act, 14);
  const f15 = lineStart(act, 15);
  const f16 = lineStart(act, 16);

  const strikeP = interpolate(frame, [f14 + 0.8 * fps, f14 + 1.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  const incomingP = spring({ frame: frame - f15, fps, config: VIBE_SPRING.smooth });
  const rewindP = spring({ frame: frame - f16, fps, config: VIBE_SPRING.smooth });

  const pulse = 0.65 + 0.35 * Math.sin((frame / fps) * 4.2);

  return (
    <Stage2D
      kicker="EP.01 · 03 / 核心转折"
      badge="PRE-STREAK SIGNAL"
      accent="gold"
      subtitle={sub.text}
      subtitleHighlight={sub.highlight}
    >
      {/* 顶部伪命题划除 → 真问题点亮 */}
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <span
              style={{
                fontSize: 30,
                fontWeight: 600,
                color: VIBE_COLOR.textMuted,
                opacity: 1 - strikeP * 0.45,
              }}
            >
              伪命题：「我是不是天生就是天才？」
            </span>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "52%",
                width: `${strikeP * 100}%`,
                height: 3,
                background: VIBE_COLOR.coral,
                borderRadius: 2,
              }}
            />
          </div>
        </div>

        <div
          style={{
            fontSize: 62,
            fontWeight: 900,
            lineHeight: 1.15,
            opacity: incomingP,
            translate: `0px ${(1 - incomingP) * 18}px`,
          }}
        >
          真正的问题：那四五年来时，
          <span style={{ color: VIBE_COLOR.goldLight, textShadow: `0 0 28px ${VIBE_COLOR.goldGlow}` }}>
            你接不接得住？
          </span>
        </div>
      </div>

      {/* 中央仪器主视图：你的时间轴 + 此刻标记 + 待点燃高光窗口 + 倒带锁定前兆框 */}
      <div
        style={{
          position: "relative",
          flex: 1,
          marginTop: 28,
          borderRadius: 24,
          background: "linear-gradient(180deg, rgba(13, 20, 36, 0.78) 0%, rgba(8, 12, 24, 0.90) 100%)",
          border: `1px solid ${VIBE_COLOR.border}`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          padding: "0 88px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* 轨道区域容器 */}
        <div style={{ position: "relative", height: 280, display: "flex", alignItems: "center" }}>
          {/* 你的生涯基线 */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 6,
              borderRadius: 3,
              background: "rgba(148, 163, 184, 0.22)",
            }}
          />

          {/* 已走过区间（左至 26%） */}
          <div
            style={{
              position: "absolute",
              left: 0,
              width: "26%",
              top: "50%",
              height: 6,
              borderRadius: 3,
              background: `linear-gradient(90deg, rgba(56, 189, 248, 0.2), ${VIBE_COLOR.cyan})`,
            }}
          />

          {/* 「此刻 · YOU ARE HERE」定位标 */}
          <div
            style={{
              position: "absolute",
              left: "26%",
              top: "50%",
              translate: "-50% -50%",
              zIndex: 6,
            }}
          >
            {/* 外圈呼吸光环 */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 44 + pulse * 14,
                height: 44 + pulse * 14,
                translate: "-50% -50%",
                borderRadius: "50%",
                border: `1.5px solid rgba(56, 189, 248, ${(0.55 * pulse).toFixed(3)})`,
              }}
            />
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: VIBE_COLOR.cyan,
                boxShadow: `0 0 20px ${VIBE_COLOR.cyanGlow}`,
                border: "3px solid #E0F2FE",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 32,
                translate: "-50% 0px",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 16px",
                borderRadius: 999,
                background: VIBE_COLOR.cyanSoft,
                border: `1px solid ${VIBE_COLOR.cyan}`,
                fontFamily: VIBE_FONT.mono,
                fontSize: 16,
                fontWeight: 700,
                color: VIBE_COLOR.cyan,
                whiteSpace: "nowrap",
              }}
            >
              <MapPin size={16} weight="fill" />
              此刻 · NOW
            </div>
          </div>

          {/* 前方待点燃的 4-5 年潜在高光窗口（62% -> 85%） */}
          <div
            style={{
              position: "absolute",
              left: "62%",
              width: "23%",
              top: "50%",
              height: 164,
              translate: "0px -50%",
              borderRadius: 18,
              border: `2px dashed rgba(245, 184, 61, ${(0.45 + 0.45 * pulse).toFixed(3)})`,
              background: `linear-gradient(180deg, rgba(245, 184, 61, ${(0.06 + 0.1 * pulse).toFixed(3)}) 0%, rgba(245, 184, 61, 0.03) 100%)`,
              opacity: incomingP,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 0",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: VIBE_FONT.mono,
                fontSize: 16,
                fontWeight: 700,
                color: VIBE_COLOR.goldLight,
              }}
            >
              <Lightning size={18} weight="fill" color={VIBE_COLOR.gold} />
              待点燃的高光窗口
            </div>
            <div style={{ fontSize: 18, color: VIBE_COLOR.textSecondary, fontWeight: 600 }}>4–5 年潜在爆发期</div>
          </div>

          {/* 句 16：倒带锁定高光期前面的「前兆研究框」（35% -> 58%） */}
          <div
            style={{
              position: "absolute",
              left: "35%",
              width: "23%",
              top: "50%",
              height: 210,
              translate: "0px -50%",
              borderRadius: 20,
              border: `2px solid ${VIBE_COLOR.cyan}`,
              background: "rgba(56, 189, 248, 0.10)",
              boxShadow: `0 0 36px rgba(56, 189, 248, 0.22)`,
              opacity: rewindP,
              scale: `${0.92 + 0.08 * rewindP}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 14px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 14px",
                borderRadius: 999,
                background: VIBE_COLOR.cyan,
                color: "#04121E",
                fontFamily: VIBE_FONT.mono,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              <MagnifyingGlass size={16} weight="bold" />
              倒带锁定 · 前兆区间
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: VIBE_COLOR.textPrimary }}>
              爆发前的共同规律？
            </div>
          </div>
        </div>
      </div>
    </Stage2D>
  );
};
