// 第 7 幕：科学家的坦白（矢量沙漏）→ 首尾回环回到人生时间轴 → 终极金句海报定格（第 32–35 句）
import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

// 结尾背景极淡的“万千生涯光点”，与第 1 / 2 幕呼应
const BG_TRACKS = Array.from({ length: 18 }, (_, i) => ({
  y: 12 + i * 5.2,
  left: 8 + random(`out-l-${i}`) * 68,
  width: 6 + random(`out-w-${i}`) * 10,
}));

export const Act7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act7;
  const sub = getActiveSubtitle(act, frame);

  const f32 = lineStart(act, 32);
  const f33 = lineStart(act, 33);
  const f34 = lineStart(act, 34);
  const f35 = lineStart(act, 35);

  // 前半段（句 32）：精致 2D 仪器沙漏
  const hourglassAlpha = interpolate(frame, [f32, f32 + 16, f33 - 12, f33 + 6], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sandProgress = interpolate(frame, [f32, f33], [0.15, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 后半段（句 33-35）：首尾回环，人生时间轴重现 + 终极金句定格
  const loopIn = spring({ frame: frame - f33, fps, config: VIBE_SPRING.smooth });
  const quoteLine1 = spring({ frame: frame - f34, fps, config: VIBE_SPRING.smooth });
  const quoteLine2 = spring({ frame: frame - f35, fps, config: VIBE_SPRING.smooth });
  const hotIgnite = interpolate(frame, [f35, f35 + 1.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  const pulse = 0.7 + 0.3 * Math.sin((frame / fps) * 3.5);
  const isFinale = frame >= f33;

  return (
    <Stage2D
      kicker="EP.01 · 07 / 结论与回环"
      badge="SCIENCE OF SUCCESS · FINALE"
      accent="gold"
      // 终极金句已占满画面正中，句 34-35 底部不重复显示同句字幕，彻底遵循不重复铁律！
      subtitle={frame >= f34 ? undefined : sub.text}
      subtitleHighlight={frame >= f34 ? undefined : sub.highlight}
    >
      {/* 句 32：科学家坦白 + 精密矢量仪器沙漏 */}
      {!isFinale && (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 88,
            opacity: hourglassAlpha,
          }}
        >
          {/* 精致 SVG 沙漏仪器 */}
          <div
            style={{
              width: 320,
              height: 360,
              borderRadius: 28,
              background: VIBE_COLOR.bgPanel,
              border: `1px solid ${VIBE_COLOR.borderStrong}`,
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 220 280" width="220" height="280">
              {/* 外框支架 */}
              <line x1="44" y1="24" x2="176" y2="24" stroke={VIBE_COLOR.goldLight} strokeWidth="5" strokeLinecap="round" />
              <line x1="44" y1="256" x2="176" y2="256" stroke={VIBE_COLOR.goldLight} strokeWidth="5" strokeLinecap="round" />
              {/* 玻璃轮廓 */}
              <path
                d="M 56 28 L 164 28 C 164 92, 122 124, 114 140 C 122 156, 164 188, 164 252 L 56 252 C 56 188, 98 156, 106 140 C 98 124, 56 92, 56 28 Z"
                fill="rgba(15, 23, 42, 0.72)"
                stroke="rgba(148, 163, 184, 0.55)"
                strokeWidth="2.5"
              />
              {/* 上部流沙 */}
              <polygon
                points={`${70 + sandProgress * 28},${66 + sandProgress * 58} ${150 - sandProgress * 28},${66 + sandProgress * 58} 110,136`}
                fill={VIBE_COLOR.gold}
                opacity="0.88"
              />
              {/* 细沙下落线 */}
              <line
                x1="110"
                y1="140"
                x2="110"
                y2="244"
                stroke={VIBE_COLOR.goldLight}
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeDashoffset={-frame * 2}
              />
              {/* 下部堆积沙丘 */}
              <polygon
                points={`64,250 156,250 110,${244 - sandProgress * 72}`}
                fill={VIBE_COLOR.goldLight}
                opacity="0.92"
              />
            </svg>
          </div>

          <div style={{ maxWidth: 760 }}>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, letterSpacing: "0.14em", color: VIBE_COLOR.cyan, marginBottom: 14 }}>
              OPEN QUESTION · 科学边界
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.2, color: VIBE_COLOR.textPrimary }}>
              「探索多久才算够？」
            </div>
            <div style={{ marginTop: 18, fontSize: 34, fontWeight: 600, color: VIBE_COLOR.goldLight }}>
              目前还没有标准公式。
            </div>
            <div
              style={{
                marginTop: 28,
                padding: "16px 24px",
                borderRadius: 14,
                background: "rgba(15, 23, 42, 0.78)",
                border: `1px solid ${VIBE_COLOR.border}`,
                fontSize: 22,
                color: VIBE_COLOR.textSecondary,
                lineHeight: 1.5,
              }}
            >
              论文作者王大顺（Dashun Wang）在采访中坦言：探索与聚焦的切换时机因行业与个人而异，但<strong style={{ color: VIBE_COLOR.textPrimary }}>先广度试错、再深度聚焦</strong>的顺序被数据反复证实。
            </div>
          </div>
        </div>
      )}

      {/* 句 33-35：首尾回环——人生时间轴点燃 + 终极金句海报定格 */}
      {isFinale && (
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            opacity: loopIn,
          }}
        >
          {/* 背景呼应：万千普通人职业热力条若隐若现 */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: hotIgnite * 0.28 }}>
            {BG_TRACKS.map((t, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: "6%",
                  right: "6%",
                  top: `${t.y}%`,
                  height: 3,
                  background: "rgba(148,163,184,0.12)",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: `${t.left}%`,
                    width: `${t.width}%`,
                    height: 3,
                    borderRadius: 2,
                    background: VIBE_COLOR.gold,
                    boxShadow: `0 0 10px ${VIBE_COLOR.goldGlow}`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* 终极双行金句海报（正中视觉焦点） */}
          <div style={{ position: "relative", zIndex: 4, textAlign: "center", maxWidth: 1460 }}>
            <div
              style={{
                fontFamily: VIBE_FONT.mono,
                fontSize: 19,
                letterSpacing: "0.24em",
                color: VIBE_COLOR.gold,
                marginBottom: 24,
                opacity: quoteLine1,
              }}
            >
              THE SCIENCE OF SUCCESS · EP.01
            </div>

            <div
              style={{
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 1.25,
                color: VIBE_COLOR.textPrimary,
                opacity: quoteLine1,
                translate: `0px ${(1 - quoteLine1) * 24}px`,
              }}
            >
              天才不是一种人
            </div>

            <div
              style={{
                marginTop: 18,
                fontSize: 66,
                fontWeight: 900,
                lineHeight: 1.28,
                color: VIBE_COLOR.goldLight,
                textShadow: `0 0 42px ${VIBE_COLOR.goldGlow}`,
                opacity: quoteLine2,
                translate: `0px ${(1 - quoteLine2) * 26}px`,
              }}
            >
              是你一生中，被你自己接住的那四五年
            </div>
          </div>

          {/* 下方回环时间轴：此刻 → 前方四五年缓缓燃起 */}
          <div style={{ position: "relative", zIndex: 4, width: "84%", height: 110, marginTop: 68 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 44, height: 6, borderRadius: 3, background: "rgba(148,163,184,0.24)" }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                width: "38%",
                top: 44,
                height: 6,
                borderRadius: 3,
                background: `linear-gradient(90deg, rgba(56,189,248,0.18), ${VIBE_COLOR.cyan})`,
              }}
            />

            {/* 此刻标记 */}
            <div style={{ position: "absolute", left: "38%", top: 47, translate: "-50% -50%" }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: VIBE_COLOR.cyan,
                  boxShadow: `0 0 ${Math.round(18 + 10 * pulse)}px ${VIBE_COLOR.cyanGlow}`,
                  border: "3px solid #E0F2FE",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 26,
                  translate: "-50% 0px",
                  fontFamily: VIBE_FONT.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: VIBE_COLOR.cyan,
                  whiteSpace: "nowrap",
                }}
              >
                此刻 · NOW
              </div>
            </div>

            {/* 前方缓缓燃起的高光段（44% -> 68%） */}
            <div
              style={{
                position: "absolute",
                left: "44%",
                top: 41,
                width: `${24 * hotIgnite}%`,
                height: 12,
                borderRadius: 6,
                background: `linear-gradient(90deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`,
                boxShadow: `0 0 34px ${VIBE_COLOR.goldGlow}, 0 0 12px ${VIBE_COLOR.goldLight}`,
              }}
            />
            {hotIgnite > 0.35 && (
              <div
                style={{
                  position: "absolute",
                  left: "56%",
                  top: 68,
                  translate: "-50% 0px",
                  opacity: hotIgnite,
                  fontFamily: VIBE_FONT.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: VIBE_COLOR.goldLight,
                  whiteSpace: "nowrap",
                }}
              >
                ★ YOUR HOT STREAK · 你的那四五年
              </div>
            )}
          </div>

          {/* 极简底部学术来源与 AI 标注（符合选题数据第 5 条风险合规） */}
          <div
            style={{
              position: "absolute",
              bottom: -86,
              fontFamily: VIBE_FONT.mono,
              fontSize: 16,
              color: VIBE_COLOR.textMuted,
              letterSpacing: "0.06em",
              opacity: quoteLine2,
            }}
          >
            SOURCE: Liu et al., Nature (2018) & Nature Communications (2021) · AI 辅助制作
          </div>
        </div>
      )}
    </Stage2D>
  );
};
