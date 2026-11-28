// 第 1 幕：钩子与人生时间轴（第 1–6 句）
// 随配音逐拍推进：展开人生基线 → 暗淡日常 → 34-39岁骤然点燃 → 4张代表作卡片弹出 → 「天才？」→ 翻转定格「天才不是一种人，是一段时间」
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sparkle, TrendUp, Medal, RocketLaunch } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

type WorkCard = {
  age: number;
  label: string;
  score: string;
  height: number;
  offsetFrac: number; // 相对第4句起点的延迟（秒）
  icon: "sparkle" | "trend" | "medal" | "rocket";
};

const WORKS: WorkCard[] = [
  { age: 34.6, label: "突破之作", score: "IMPACT ×2.8", height: 140, offsetFrac: 0.1, icon: "sparkle" },
  { age: 35.9, label: "口碑爆发", score: "IMPACT ×4.1", height: 186, offsetFrac: 0.65, icon: "trend" },
  { age: 37.2, label: "生涯巅峰", score: "IMPACT ×6.4", height: 232, offsetFrac: 1.25, icon: "medal" },
  { age: 38.5, label: "持续高产", score: "IMPACT ×5.2", height: 172, offsetFrac: 1.85, icon: "rocket" },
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

export const Act1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act1;
  const sub = getActiveSubtitle(act, frame);

  const f1 = lineStart(act, 1);
  const f2 = lineStart(act, 2);
  const f3 = lineStart(act, 3);
  const f4 = lineStart(act, 4);
  const f5 = lineStart(act, 5);
  const f6 = lineStart(act, 6);

  // 1. 生涯基线沿第1句平滑铺满 (f1 -> f1 + 3.2s)
  const lineProgress = interpolate(frame, [f1, f1 + 3.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 2. 第2句：日常平淡柱形微弱浮现
  const dimBarsP = interpolate(frame, [f2, f2 + 1.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 3. 第3句：中段 4-5 年高光区间骤然点燃
  const hotProgress = interpolate(frame, [f3 + 0.5 * fps, f3 + 1.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 4. 第5句：「天才？」标签浮现；第6句：切换为核心大标题
  const geniusTagP = spring({ frame: frame - f5, fps, config: VIBE_SPRING.snappy });
  const titleFlipP = spring({ frame: frame - f6, fps, config: VIBE_SPRING.smooth });

  const pulse = 0.86 + 0.14 * Math.sin((frame / fps) * 3.2);
  const hotLeftPct = ageToPct(HOT_START);
  const hotWidthPct = ageToPct(HOT_END) - hotLeftPct;

  const ticks = [22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62];
  const minorTicks = Array.from({ length: END_AGE - START_AGE + 1 }, (_, i) => START_AGE + i);

  // 顶部标题随剧情演化（绝不与底部字幕重复，只提炼核心概念）
  const isRevealed = frame >= f6;

  return (
    <Stage2D
      kicker="EP.01 · 01 / 职业生涯时间轴"
      badge={isRevealed ? "HOT STREAK · 4–5 YRS" : "CAREER TIMELINE"}
      accent="gold"
      subtitle={sub.text}
      subtitleHighlight={sub.highlight}
    >
      {/* 顶部标题区：前 5 句简洁定位，第 6 句亮出全片核心命题 */}
      <div
        style={{
          marginTop: 10,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          minHeight: 112,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: VIBE_FONT.mono,
              fontSize: 19,
              letterSpacing: "0.14em",
              color: VIBE_COLOR.gold,
              marginBottom: 8,
            }}
          >
            {isRevealed ? "CORE THESIS · 核心发现" : "LIFE TRAJECTORY · 生涯全貌"}
          </div>
          {!isRevealed ? (
            <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.15, color: VIBE_COLOR.textPrimary }}>
              摊开一个人的一生
              {frame >= f5 && (
                <span
                  style={{
                    marginLeft: 24,
                    display: "inline-block",
                    padding: "4px 20px",
                    borderRadius: 12,
                    background: VIBE_COLOR.goldSoft,
                    border: `1.5px solid ${VIBE_COLOR.gold}`,
                    color: VIBE_COLOR.goldLight,
                    fontSize: 40,
                    verticalAlign: "middle",
                    opacity: geniusTagP,
                    scale: `${0.85 + 0.15 * geniusTagP}`,
                  }}
                >
                  「天才」？
                </span>
              )}
            </div>
          ) : (
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 1.15,
                color: VIBE_COLOR.textPrimary,
                opacity: titleFlipP,
                translate: `0px ${(1 - titleFlipP) * 18}px`,
              }}
            >
              天才不是一种人，是
              <span style={{ color: VIBE_COLOR.goldLight, textShadow: `0 0 32px ${VIBE_COLOR.goldGlow}` }}>
                一段时间
              </span>
            </div>
          )}
        </div>

        {/* 右侧均值仪表读数卡片（点燃后出现） */}
        <div
          style={{
            opacity: hotProgress,
            translate: `0px ${(1 - hotProgress) * 14}px`,
            padding: "14px 24px",
            borderRadius: 14,
            background: VIBE_COLOR.bgPanel,
            border: `1px solid rgba(245, 184, 61, 0.36)`,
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

      {/* 主仪器画布 */}
      <div
        style={{
          position: "relative",
          flex: 1,
          marginTop: 24,
          borderRadius: 24,
          background: "linear-gradient(180deg, rgba(13, 20, 36, 0.74) 0%, rgba(8, 12, 24, 0.88) 100%)",
          border: `1px solid ${VIBE_COLOR.border}`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          overflow: "hidden",
          padding: "0 72px",
        }}
      >
        {/* 纵向参考淡线 */}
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

        {/* 第2句：平时低矮平淡输出微条（对比后续的高光爆发） */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 132,
            height: 70,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            opacity: dimBarsP * 0.55,
            pointerEvents: "none",
          }}
        >
          {minorTicks.map((age) => {
            const isHot = age >= HOT_START && age <= HOT_END;
            const baseH = 12 + ((age * 17) % 19);
            const h = isHot ? baseH + hotProgress * 36 : baseH;
            return (
              <div
                key={age}
                style={{
                  width: 6,
                  height: h,
                  borderRadius: 3,
                  background: isHot && hotProgress > 0.2 ? VIBE_COLOR.gold : "rgba(148, 163, 184, 0.28)",
                  opacity: ageToPct(age) / 100 <= lineProgress ? 1 : 0,
                }}
              />
            );
          })}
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

        {/* 高光区间顶部胶囊 */}
        <div
          style={{
            position: "absolute",
            left: `calc(72px + (100% - 144px) * ${(hotLeftPct + hotWidthPct / 2) / 100})`,
            top: 26,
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

        {/* 左/右平淡期注解 */}
        <div style={{ position: "absolute", left: 88, top: 112, opacity: dimBarsP * 0.78 }}>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, color: VIBE_COLOR.textMuted, letterSpacing: "0.12em" }}>
            BASELINE OUTPUT
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: VIBE_COLOR.textSecondary, marginTop: 4 }}>
            漫长平淡的蓄力期
          </div>
        </div>

        <div style={{ position: "absolute", right: 88, top: 112, textAlign: "right", opacity: dimBarsP * 0.78 }}>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, color: VIBE_COLOR.textMuted, letterSpacing: "0.12em" }}>
            POST-STREAK
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: VIBE_COLOR.textSecondary, marginTop: 4 }}>
            回归常态输出
          </div>
        </div>

        {/* 第4句：4张代表作玻璃卡片依次弹性弹出 */}
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 138, height: 360, pointerEvents: "none" }}>
          {WORKS.map((w, idx) => {
            const p = spring({ frame: frame - (f4 + Math.round(w.offsetFrac * fps)), fps, config: VIBE_SPRING.snappy });
            const pct = ageToPct(w.age);
            const spreadOffsets = [-235, -50, 135, 315];
            const cardOffsetX = spreadOffsets[idx];

            return (
              <React.Fragment key={w.label}>
                <svg width="100%" height="360" style={{ position: "absolute", inset: 0, overflow: "visible", opacity: p }}>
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
                  <div style={{ marginTop: 10, height: 5, borderRadius: 3, background: "rgba(148,163,184,0.18)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${Math.min(100, (w.height / 232) * 100)}%`,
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

        {/* 底部时间轴主轨道 */}
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 82, height: 60 }}>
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
