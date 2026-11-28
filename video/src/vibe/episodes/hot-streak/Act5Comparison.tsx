// 第 5 幕：三栏对比「两个动作缺一不可」（第 23–26 句）
// 随配音逐张点亮：只乱试不收（热身） vs 只死磕不试（挖错坑） vs 先试再收（接住高光）
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Compass, WarningCircle, Trophy } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

type ColSpec = {
  id: "wild" | "dig" | "both";
  code: string;
  title: string;
  formula: string;
  verdict: string;
  accent: string;
  softBg: string;
  isWinner?: boolean;
};

const COLS: ColSpec[] = [
  {
    id: "wild",
    code: "PATTERN A",
    title: "只乱试 · 不收拢",
    formula: "探索 ✓   聚焦 ✕",
    verdict: "一辈子都在起跑线上热身",
    accent: VIBE_COLOR.cyan,
    softBg: VIBE_COLOR.cyanSoft,
  },
  {
    id: "dig",
    code: "PATTERN B",
    title: "只死磕 · 不探索",
    formula: "探索 ✕   聚焦 ✓",
    verdict: "可能一开始就挖错了地方",
    accent: VIBE_COLOR.coral,
    softBg: VIBE_COLOR.coralSoft,
  },
  {
    id: "both",
    code: "PATTERN C · 最佳路径",
    title: "先探索 · 再聚焦",
    formula: "探索 ✓   聚焦 ✓",
    verdict: "最可能接住那四五年",
    accent: VIBE_COLOR.goldLight,
    softBg: VIBE_COLOR.goldSoft,
    isWinner: true,
  },
];

const TrajectoryGraphic: React.FC<{ id: ColSpec["id"]; drawP: number }> = ({ id, drawP }) => {
  return (
    <svg viewBox="0 0 420 220" width="100%" height="220" style={{ display: "block" }}>
      <rect x="0" y="0" width="420" height="220" rx="16" fill="rgba(6, 10, 19, 0.72)" stroke="rgba(148,163,184,0.14)" />
      {/* 内部微网格 */}
      {[55, 110, 165].map((y) => (
        <line key={y} x1="16" y1={y} x2="404" y2={y} stroke="rgba(148,163,184,0.08)" />
      ))}

      {id === "wild" && (
        <>
          {/* 起跑线标尺 */}
          <line x1="56" y1="24" x2="56" y2="196" stroke="rgba(56,189,248,0.35)" strokeDasharray="4 4" />
          <text x="66" y="40" fill="rgba(148,163,184,0.6)" fontSize="13" fontFamily={VIBE_FONT.mono}>
            STARTING LINE
          </text>
          {/* 散乱折返路径，始终冲不出去 */}
          <path
            d="M 56 110 C 110 42, 130 175, 175 68 C 215 162, 235 55, 285 152 C 315 80, 345 148, 372 95"
            fill="none"
            stroke={VIBE_COLOR.cyan}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="620"
            strokeDashoffset={620 * (1 - drawP)}
          />
          {[
            [175, 68],
            [285, 152],
            [372, 95],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.5" fill={VIBE_COLOR.cyan} opacity={drawP} />
          ))}
        </>
      )}

      {id === "dig" && (
        <>
          {/* 右上方真正的高光矿脉（被错过） */}
          <rect
            x="270"
            y="26"
            width="112"
            height="46"
            rx="10"
            fill="rgba(245,184,61,0.08)"
            stroke="rgba(245,184,61,0.45)"
            strokeDasharray="4 4"
          />
          <text x="284" y="54" fill="rgba(245,184,61,0.75)" fontSize="13" fontFamily={VIBE_FONT.mono}>
            MISSED PEAK
          </text>
          {/* 笔直往下钻进深坑 */}
          <line
            x1="150"
            y1="30"
            x2="150"
            y2={30 + 162 * drawP}
            stroke={VIBE_COLOR.coral}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="150" cy={30 + 162 * drawP} r="7" fill={VIBE_COLOR.coral} />
          <path d="M 110 192 L 190 192" stroke="rgba(251,113,133,0.45)" strokeWidth="2" strokeDasharray="4 4" />
          <text x="168" y="182" fill={VIBE_COLOR.coral} fontSize="13" fontFamily={VIBE_FONT.mono} opacity={drawP}>
            DEAD END
          </text>
        </>
      )}

      {id === "both" && (
        <>
          {/* 先多分支探索 */}
          <path d="M 38 118 Q 92 48 168 96" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth="2.5" strokeDasharray="180" strokeDashoffset={180 * (1 - drawP)} />
          <path d="M 38 118 Q 96 184 168 132" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth="2.5" strokeDasharray="180" strokeDashoffset={180 * (1 - drawP)} />
          <path d="M 38 118 L 168 118" fill="none" stroke="rgba(245,184,61,0.7)" strokeWidth="2.5" strokeDasharray="150" strokeDashoffset={150 * (1 - drawP)} />
          {/* 收拢并冲入金色爆发区 */}
          <path
            d="M 168 118 C 228 118, 266 64, 378 52"
            fill="none"
            stroke={VIBE_COLOR.goldLight}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="260"
            strokeDashoffset={260 * (1 - drawP)}
          />
          <circle cx="378" cy="52" r="14" fill="rgba(245,184,61,0.28)" opacity={drawP} />
          <circle cx="378" cy="52" r="7" fill={VIBE_COLOR.goldLight} opacity={drawP} />
          <text x="272" y="106" fill={VIBE_COLOR.goldLight} fontSize="14" fontWeight="700" fontFamily={VIBE_FONT.mono} opacity={drawP}>
            ★ HOT STREAK
          </text>
        </>
      )}
    </svg>
  );
};

export const Act5Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act5;
  const sub = getActiveSubtitle(act, frame);

  const f23 = lineStart(act, 23);
  const f24 = lineStart(act, 24);
  const f25 = lineStart(act, 25);
  const f26 = lineStart(act, 26);

  const headerIn = spring({ frame, fps, config: VIBE_SPRING.smooth });

  // 决定当前高亮哪一列：句23全亮概览，句24左，句25中，句26右（胜出）
  const activeCol: ColSpec["id"] | "all" =
    frame >= f26 ? "both" : frame >= f25 ? "dig" : frame >= f24 ? "wild" : "all";

  return (
    <Stage2D
      kicker="EP.01 · 05 / 行为模式对照"
      badge="NECESSARY & SUFFICIENT"
      accent="gold"
      subtitle={sub.text}
      subtitleHighlight={sub.highlight}
    >
      <div
        style={{
          marginTop: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          opacity: headerIn,
          translate: `0px ${(1 - headerIn) * 16}px`,
        }}
      >
        <div>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, letterSpacing: "0.14em", color: VIBE_COLOR.gold, marginBottom: 6 }}>
            CONTROLLED COMPARISON · 论文对照实验
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.15 }}>
            探索与聚焦，
            <span style={{ color: VIBE_COLOR.goldLight }}>两个动作缺一不可</span>
          </div>
        </div>
        <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 16, color: VIBE_COLOR.textMuted, paddingBottom: 6 }}>
          LIU ET AL. · NATURE COMMUNICATIONS 2021
        </div>
      </div>

      {/* 三栏大卡片 */}
      <div
        style={{
          flex: 1,
          marginTop: 26,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 24,
        }}
      >
        {COLS.map((col, idx) => {
          const triggerFrame = idx === 0 ? f24 : idx === 1 ? f25 : f26;
          const cardIn = spring({ frame: frame - (f23 + idx * 6), fps, config: VIBE_SPRING.smooth });
          const drawP = interpolate(frame, [triggerFrame - 4, triggerFrame + 1.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const isActive = activeCol === col.id;
          const isDimmed = activeCol !== "all" && !isActive;

          return (
            <div
              key={col.id}
              style={{
                borderRadius: 24,
                padding: "28px 28px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background:
                  col.isWinner && isActive
                    ? "linear-gradient(155deg, rgba(46, 35, 16, 0.94) 0%, rgba(15, 22, 38, 0.96) 100%)"
                    : VIBE_COLOR.bgPanel,
                border: isActive
                  ? `2px solid ${col.accent}`
                  : `1px solid ${VIBE_COLOR.border}`,
                boxShadow: isActive
                  ? `0 22px 52px rgba(0, 0, 0, 0.55), 0 0 36px ${col.isWinner ? VIBE_COLOR.goldGlow : "rgba(56,189,248,0.18)"}`
                  : "0 14px 30px rgba(0, 0, 0, 0.32)",
                opacity: cardIn * (isDimmed ? 0.5 : 1),
                scale: `${(0.95 + 0.05 * cardIn) * (isActive ? 1.025 : 1)}`,
                translate: `0px ${(1 - cardIn) * 20}px`,
              }}
            >
              {/* 顶部编号与图标 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 15, fontWeight: 700, color: col.accent, letterSpacing: "0.1em" }}>
                    {col.code}
                  </span>
                  {col.id === "wild" ? (
                    <Compass size={26} weight="duotone" color={col.accent} />
                  ) : col.id === "dig" ? (
                    <WarningCircle size={26} weight="duotone" color={col.accent} />
                  ) : (
                    <Trophy size={26} weight="duotone" color={col.accent} />
                  )}
                </div>

                <div style={{ fontSize: 38, fontWeight: 900, color: col.isWinner && isActive ? VIBE_COLOR.goldLight : VIBE_COLOR.textPrimary, marginTop: 12 }}>
                  {col.title}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    display: "inline-block",
                    padding: "5px 14px",
                    borderRadius: 999,
                    background: col.softBg,
                    fontFamily: VIBE_FONT.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: col.accent,
                  }}
                >
                  {col.formula}
                </div>
              </div>

              {/* 中间 2D 矢量轨迹图 */}
              <div style={{ margin: "18px 0" }}>
                <TrajectoryGraphic id={col.id} drawP={Math.max(0.18, drawP)} />
              </div>

              {/* 底部结论条 */}
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 14,
                  background: isActive ? col.softBg : "rgba(15, 23, 42, 0.65)",
                  border: `1px solid ${isActive ? col.accent + "66" : VIBE_COLOR.border}`,
                  fontSize: 23,
                  fontWeight: 800,
                  color: isActive ? col.accent : VIBE_COLOR.textSecondary,
                  textAlign: "center",
                }}
              >
                {col.verdict}
              </div>
            </div>
          );
        })}
      </div>
    </Stage2D>
  );
};
