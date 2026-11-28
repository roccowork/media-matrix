// 样板镜头 1：人生时间轴 & 4–5 年高光区间（对应开场钩子 / 结尾回环）
// 纯 Remotion 2D + SVG + Spring 弹性动效，深色科技/仪器风
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sparkle, TrendUp, Medal, RocketLaunch } from "@phosphor-icons/react";
import { Stage2D } from "../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../theme";

type WorkCard = {
  age: number;
  label: string;
  score: string;
  height: number;
  delay: number;
  icon: "sparkle" | "trend" | "medal" | "rocket";
};

const WORKS: WorkCard[] = [
  { age: 34.6, label: "突破之作", score: "IMPACT ×2.8", height: 145, delay: 42, icon: "sparkle" },
  { age: 35.9, label: "口碑爆发", score: "IMPACT ×4.1", height: 190, delay: 52, icon: "trend" },
  { age: 37.2, label: "生涯巅峰", score: "IMPACT ×6.4", height: 235, delay: 62, icon: "medal" },
  { age: 38.5, label: "持续高产", score: "IMPACT ×5.2", height: 175, delay: 72, icon: "rocket" },
];

const START_AGE = 22;
const END_AGE = 62;
const HOT_START = 34;
const HOT_END = 39;

const ageToPct = (age: number) => ((age - START_AGE) / (END_AGE - START_AGE)) * 100;

const CardIcon: React.FC<{ kind: WorkCard["icon"] }> = ({ kind }) => {
  const props = { size: 22, weight: "duotone" as const, color: VIBE_COLOR.goldLight };
  if (kind === "sparkle") return <Sparkle {...props} />;
  if (kind === "trend") return <TrendUp {...props} />;
  if (kind === "medal") return <Medal {...props} />;
  return <RocketLaunch {...props} />;
};

export const SampleTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. 标题入场
  const titleIn = spring({ frame, fps, config: VIBE_SPRING.smooth });

  // 2. 生涯基线展开 (0 -> 34 帧)
  const lineProgress = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 3. 高光段点燃 (32 -> 60 帧)
  const hotProgress = interpolate(frame, [32, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 4. 扫描呼吸微光
  const pulse = 0.85 + 0.15 * Math.sin((frame / fps) * 3.5);

  const hotLeftPct = ageToPct(HOT_START);
  const hotWidthPct = ageToPct(HOT_END) - hotLeftPct;

  const ticks = [22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62];
  const minorTicks = Array.from({ length: END_AGE - START_AGE + 1 }, (_, i) => START_AGE + i);

  return (
    <Stage2D
      kicker="EP.01 · 01 / 职业生涯时间轴"
      badge="AVG. HOT STREAK · 4–5 YRS"
      accent="gold"
      subtitle="那几年，你拿出来的东西，一件比一件好。"
      subtitleHighlight="一件比一件好"
    >
      {/* 顶部主视觉标题区 */}
      <div
        style={{
          marginTop: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          opacity: titleIn,
          translate: `0px ${(1 - titleIn) * 20}px`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: VIBE_FONT.mono,
              fontSize: 20,
              letterSpacing: "0.14em",
              color: VIBE_COLOR.gold,
              marginBottom: 10,
            }}
          >
            CAREER TIMELINE · 生涯轨迹
          </div>
          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "0.02em",
              color: VIBE_COLOR.textPrimary,
            }}
          >
            天才不是一种人，是
            <span
              style={{
                color: VIBE_COLOR.goldLight,
                textShadow: `0 0 32px ${VIBE_COLOR.goldGlow}`,
              }}
            >
              一段时间
            </span>
          </div>
        </div>

        {/* 右侧关键指标胶囊 */}
        <div
          style={{
            display: "flex",
            gap: 20,
            opacity: hotProgress,
            translate: `0px ${(1 - hotProgress) * 14}px`,
          }}
        >
          <div
            style={{
              padding: "14px 24px",
              borderRadius: 14,
              background: VIBE_COLOR.bgPanel,
              border: `1px solid rgba(245, 184, 61, 0.35)`,
              boxShadow: `0 0 28px rgba(245, 184, 61, 0.14)`,
            }}
          >
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, color: VIBE_COLOR.textSecondary, letterSpacing: "0.1em" }}>
              高光持续均值
            </div>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 38, fontWeight: 700, color: VIBE_COLOR.goldLight, marginTop: 2 }}>
              4.5 <span style={{ fontSize: 20, fontWeight: 500, color: VIBE_COLOR.gold }}>年</span>
            </div>
          </div>
        </div>
      </div>

      {/* 核心仪器主画布：生涯时间轴 + 弹出代表作卡片 */}
      <div
        style={{
          position: "relative",
          flex: 1,
          marginTop: 28,
          borderRadius: 24,
          background: "linear-gradient(180deg, rgba(13, 20, 36, 0.74) 0%, rgba(8, 12, 24, 0.88) 100%)",
          border: `1px solid ${VIBE_COLOR.border}`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          overflow: "hidden",
          padding: "0 72px",
        }}
      >
        {/* 背景纵向参考淡线 */}
        <div style={{ position: "absolute", inset: "0 72px", pointerEvents: "none" }}>
          {ticks.map((age) => (
            <div
              key={age}
              style={{
                position: "absolute",
                left: `${ageToPct(age)}%`,
                top: 0,
                bottom: 0,
                width: 1,
                background:
                  age >= HOT_START && age <= HOT_END
                    ? `rgba(245, 184, 61, ${(0.22 * hotProgress).toFixed(3)})`
                    : "rgba(148, 163, 184, 0.07)",
              }}
            />
          ))}
        </div>

        {/* 高光区间纵向柔和热力带 */}
        <div
          style={{
            position: "absolute",
            left: `calc(72px + (100% - 144px) * ${hotLeftPct / 100})`,
            width: `calc((100% - 144px) * ${hotWidthPct / 100})`,
            top: 0,
            bottom: 0,
            background: `linear-gradient(180deg, rgba(245, 184, 61, 0.02) 0%, rgba(245, 184, 61, ${(0.18 * hotProgress * pulse).toFixed(3)}) 65%, rgba(245, 184, 61, ${(0.06 * hotProgress).toFixed(3)}) 100%)`,
            borderLeft: `1px dashed rgba(245, 184, 61, ${(0.45 * hotProgress).toFixed(3)})`,
            borderRight: `1px dashed rgba(245, 184, 61, ${(0.45 * hotProgress).toFixed(3)})`,
            pointerEvents: "none",
          }}
        />

        {/* 高光期顶部悬浮区间标签 */}
        <div
          style={{
            position: "absolute",
            left: `calc(72px + (100% - 144px) * ${(hotLeftPct + hotWidthPct / 2) / 100})`,
            top: 28,
            translate: "-50% 0px",
            opacity: hotProgress,
            scale: `${0.9 + 0.1 * hotProgress}`,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(245, 184, 61, 0.16)",
            border: `1px solid ${VIBE_COLOR.gold}`,
            boxShadow: `0 0 24px ${VIBE_COLOR.goldGlow}`,
            fontFamily: VIBE_FONT.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: VIBE_COLOR.goldLight,
            whiteSpace: "nowrap",
          }}
        >
          ★ HOT STREAK · 爆发高光期（34–39 岁）
        </div>

        {/* 暗淡区注解（左/右） */}
        <div
          style={{
            position: "absolute",
            left: 88,
            top: 120,
            opacity: interpolate(frame, [16, 32], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, color: VIBE_COLOR.textMuted, letterSpacing: "0.12em" }}>
            BASELINE OUTPUT
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: VIBE_COLOR.textSecondary, marginTop: 4 }}>
            漫长平淡的蓄力期
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 88,
            top: 120,
            textAlign: "right",
            opacity: interpolate(frame, [24, 42], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, color: VIBE_COLOR.textMuted, letterSpacing: "0.12em" }}>
            POST-STREAK
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: VIBE_COLOR.textSecondary, marginTop: 4 }}>
            回归常态输出
          </div>
        </div>

        {/* 高光区间上方弹出的 4 张代表作卡片（均匀错开，绝不遮挡） */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 138,
            height: 360,
            pointerEvents: "none",
          }}
        >
          {WORKS.map((w, idx) => {
            const p = spring({ frame: frame - w.delay, fps, config: VIBE_SPRING.snappy });
            const pct = ageToPct(w.age);
            // 卡片横向略微拉开，避免 4 张卡片挤在 5 年区间内重叠
            const spreadOffsets = [-235, -50, 135, 315];
            const cardOffsetX = spreadOffsets[idx];

            return (
              <React.Fragment key={w.label}>
                {/* 连接作品节点到时间轴的折线光柱（SVG） */}
                <svg
                  width="100%"
                  height="360"
                  style={{ position: "absolute", inset: 0, overflow: "visible", opacity: p }}
                >
                  <line
                    x1={`${pct}%`}
                    y1={360}
                    x2={`calc(${pct}% + ${cardOffsetX}px)`}
                    y2={360 - w.height}
                    stroke={VIBE_COLOR.gold}
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    opacity={0.75}
                  />
                  <circle cx={`${pct}%`} cy={360} r={6} fill={VIBE_COLOR.goldLight} />
                </svg>

                {/* 玻璃质感作品卡片 */}
                <div
                  style={{
                    position: "absolute",
                    left: `calc(${pct}% + ${cardOffsetX}px)`,
                    bottom: w.height,
                    translate: `-50% ${(1 - p) * 24}px`,
                    scale: `${0.85 + 0.15 * p}`,
                    opacity: p,
                    width: 196,
                    padding: "14px 16px",
                    borderRadius: 16,
                    background: "linear-gradient(155deg, rgba(30, 41, 68, 0.94) 0%, rgba(13, 20, 36, 0.96) 100%)",
                    border: `1.5px solid rgba(245, 184, 61, ${idx === 2 ? 0.9 : 0.48})`,
                    boxShadow:
                      idx === 2
                        ? `0 12px 32px rgba(0,0,0,0.6), 0 0 28px rgba(245, 184, 61, 0.35)`
                        : "0 10px 24px rgba(0,0,0,0.5)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <CardIcon kind={w.icon} />
                    <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 13, fontWeight: 700, color: VIBE_COLOR.gold }}>
                      {w.score}
                    </span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: VIBE_COLOR.textPrimary }}>{w.label}</div>
                  {/* 卡片内微型品质增长条 */}
                  <div style={{ marginTop: 10, height: 5, borderRadius: 3, background: "rgba(148,163,184,0.18)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${Math.min(100, (w.height / 235) * 100)}%`,
                        height: "100%",
                        borderRadius: 3,
                        background: `linear-gradient(90deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.goldLight})`,
                      }}
                    />
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* 底部主时间轴轨道 */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 84,
            height: 60,
          }}
        >
          {/* 暗灰基线轨道 */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 14,
              width: `${lineProgress * 100}%`,
              height: 6,
              borderRadius: 3,
              background: "linear-gradient(90deg, rgba(100, 116, 139, 0.35), rgba(148, 163, 184, 0.55), rgba(100, 116, 139, 0.3))",
            }}
          />

          {/* 琥珀金高光段轨道 */}
          <div
            style={{
              position: "absolute",
              left: `${hotLeftPct}%`,
              top: 11,
              width: `${hotWidthPct * hotProgress}%`,
              height: 12,
              borderRadius: 6,
              background: `linear-gradient(90deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`,
              boxShadow: `0 0 28px ${VIBE_COLOR.goldGlow}, 0 0 10px ${VIBE_COLOR.goldLight}`,
            }}
          />

          {/* 精细年份小刻度 */}
          {minorTicks.map((age) => {
            const pct = ageToPct(age);
            const isMajor = ticks.includes(age);
            const isHot = age >= HOT_START && age <= HOT_END;
            const visible = pct / 100 <= lineProgress + 0.01;
            return (
              <div
                key={age}
                style={{
                  position: "absolute",
                  left: `${pct}%`,
                  top: 26,
                  opacity: visible ? 1 : 0,
                  translate: "-50% 0px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: isMajor ? 2 : 1,
                    height: isMajor ? 14 : 7,
                    background: isHot && hotProgress > 0.2 ? VIBE_COLOR.gold : isMajor ? VIBE_COLOR.textSecondary : VIBE_COLOR.textMuted,
                    opacity: isMajor ? 0.9 : 0.45,
                  }}
                />
                {isMajor && (
                  <span
                    style={{
                      marginTop: 8,
                      fontFamily: VIBE_FONT.mono,
                      fontSize: 17,
                      fontWeight: isHot ? 700 : 500,
                      color: isHot && hotProgress > 0.2 ? VIBE_COLOR.goldLight : VIBE_COLOR.textMuted,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {age}岁
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Stage2D>
  );
};
