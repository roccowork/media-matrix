// 样板镜头 3：2×2 探索 vs 聚焦自测象限（高收藏率核心信息图）
// 纯 Remotion 2D 卡片 + SVG 微动效路径图示 + 依次高亮聚焦右上角「高光区」
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Compass, Target, HourglassMedium, WarningCircle, ArrowUpRight, ArrowRight } from "@phosphor-icons/react";
import { Stage2D } from "../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../theme";

type CellData = {
  id: string;
  tag: string;
  title: string;
  desc: string;
  accent: string;
  softBg: string;
  isWinner?: boolean;
  delay: number;
};

const CELLS: CellData[] = [
  {
    id: "top-left",
    tag: "探索少 · 过早收拢",
    title: "小心挖错坑",
    desc: "一头扎进窄赛道，努力全砸在低天花板上",
    accent: VIBE_COLOR.coral,
    softBg: VIBE_COLOR.coralSoft,
    delay: 46,
  },
  {
    id: "top-right",
    tag: "先探索 · 再聚焦",
    title: "接住高光期",
    desc: "广度试错找准信号，集中火力引爆 4–5 年巅峰",
    accent: VIBE_COLOR.goldLight,
    softBg: VIBE_COLOR.goldSoft,
    isWinner: true,
    delay: 64,
  },
  {
    id: "bottom-left",
    tag: "探索少 · 没收拢",
    title: "停在原地",
    desc: "既没试过新方向，也没积累深度作品",
    accent: VIBE_COLOR.textSecondary,
    softBg: "rgba(148, 163, 184, 0.10)",
    delay: 14,
  },
  {
    id: "bottom-right",
    tag: "一直试 · 没收拢",
    title: "永远在热身",
    desc: "什么都浅尝辄止，始终停在起跑线上",
    accent: VIBE_COLOR.cyan,
    softBg: VIBE_COLOR.cyanSoft,
    delay: 30,
  },
];

/** 每个象限内置的小型 2D 矢量轨迹图，用视觉一眼解释行为模式 */
const MiniDiagram: React.FC<{ id: string; progress: number }> = ({ id, progress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / fps) * 2.2;

  return (
    <svg width="160" height="84" viewBox="0 0 160 84" style={{ overflow: "visible", flexShrink: 0 }}>
      <rect x="0" y="0" width="160" height="84" rx="12" fill="rgba(6, 10, 19, 0.65)" stroke="rgba(148,163,184,0.16)" />
      {id === "bottom-left" && (
        <>
          <circle cx="80" cy="42" r={16 + Math.sin(t) * 2} fill="none" stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" />
          <circle cx="80" cy="42" r="6" fill={VIBE_COLOR.textSecondary} />
        </>
      )}
      {id === "bottom-right" && (
        <>
          <path
            d="M 22 60 C 44 18, 62 72, 86 26 C 102 64, 122 20, 140 52"
            fill="none"
            stroke={VIBE_COLOR.cyan}
            strokeWidth="2.5"
            strokeDasharray="180"
            strokeDashoffset={180 * (1 - progress)}
          />
          {[
            [44, 34],
            [86, 26],
            [118, 38],
            [140, 52],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill={VIBE_COLOR.cyan} opacity={progress} />
          ))}
        </>
      )}
      {id === "top-left" && (
        <>
          <line
            x1="80"
            y1="14"
            x2="80"
            y2={14 + 54 * progress}
            stroke={VIBE_COLOR.coral}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="80" cy={14 + 54 * progress} r="5.5" fill={VIBE_COLOR.coral} />
          <path d="M 60 66 L 100 66" stroke="rgba(251,113,133,0.45)" strokeWidth="2" strokeDasharray="4 3" />
        </>
      )}
      {id === "top-right" && (
        <>
          {/* 左侧先多路径探索 */}
          <path d="M 18 42 Q 42 16 68 38" fill="none" stroke="rgba(245,184,61,0.45)" strokeWidth="2" />
          <path d="M 18 42 Q 44 68 68 44" fill="none" stroke="rgba(245,184,61,0.45)" strokeWidth="2" />
          <path d="M 18 42 L 68 42" fill="none" stroke="rgba(245,184,61,0.6)" strokeWidth="2" />
          {/* 右侧干净收拢为一条金色冲刺上升光束 */}
          <path
            d="M 68 42 C 94 42, 114 26, 142 18"
            fill="none"
            stroke={VIBE_COLOR.goldLight}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={100 * (1 - progress)}
          />
          <circle cx="142" cy="18" r={6 + Math.sin(t * 1.4) * 1.5} fill={VIBE_COLOR.goldLight} opacity={progress} />
        </>
      )}
    </svg>
  );
};

const CellIcon: React.FC<{ id: string; color: string }> = ({ id, color }) => {
  const props = { size: 28, weight: "duotone" as const, color };
  if (id === "bottom-left") return <HourglassMedium {...props} />;
  if (id === "bottom-right") return <Compass {...props} />;
  if (id === "top-left") return <WarningCircle {...props} />;
  return <Target {...props} />;
};

export const SampleMatrix2x2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: VIBE_SPRING.smooth });
  const winnerFocus = interpolate(frame, [74, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  return (
    <Stage2D
      kicker="EP.01 · 03 / 2×2 行动自测模型"
      badge="EXPLORE × EXPLOIT"
      accent="gold"
      subtitle="试过了，也收了：别慌，你的那四五年可能就在前面。"
      subtitleHighlight="你的那四五年"
    >
      {/* 顶部标题 */}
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
            SELF-DIAGNOSIS MATRIX · 建议截图自测
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.15 }}>
            对照一下，你现在在
            <span style={{ color: VIBE_COLOR.goldLight }}>哪一格？</span>
          </div>
        </div>
        <div
          style={{
            fontFamily: VIBE_FONT.mono,
            fontSize: 17,
            color: VIBE_COLOR.textMuted,
            paddingBottom: 6,
          }}
        >
          * 基于论文结论延伸的行动自测框架
        </div>
      </div>

      {/* 主体：纵轴标注 + 2×2 网格 + 横轴标注 */}
      <div style={{ flex: 1, marginTop: 26, display: "flex", gap: 22 }}>
        {/* 左侧纵轴（聚焦深度） */}
        <div
          style={{
            width: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 0 58px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <ArrowUpRight size={22} color={VIBE_COLOR.gold} weight="bold" />
            <span style={{ fontSize: 18, fontWeight: 700, color: VIBE_COLOR.goldLight, writingMode: "vertical-rl", letterSpacing: "0.15em" }}>
              已收拢聚焦
            </span>
          </div>
          <div style={{ flex: 1, width: 2, margin: "12px 0", background: `linear-gradient(180deg, ${VIBE_COLOR.gold}, rgba(148,163,184,0.2))` }} />
          <span style={{ fontSize: 17, fontWeight: 600, color: VIBE_COLOR.textMuted, writingMode: "vertical-rl", letterSpacing: "0.15em" }}>
            尚未收拢
          </span>
        </div>

        {/* 右侧网格 + 底部横轴 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: 22,
            }}
          >
            {CELLS.map((cell) => {
              const p = spring({ frame: frame - cell.delay, fps, config: VIBE_SPRING.snappy });
              const dimOthers = cell.isWinner ? 1 : 1 - winnerFocus * 0.28;
              const winScale = cell.isWinner ? 1 + winnerFocus * 0.025 : 1;

              return (
                <div
                  key={cell.id}
                  style={{
                    position: "relative",
                    borderRadius: 22,
                    padding: "28px 32px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: cell.isWinner
                      ? "linear-gradient(145deg, rgba(46, 35, 16, 0.92) 0%, rgba(16, 22, 38, 0.95) 100%)"
                      : VIBE_COLOR.bgPanel,
                    border: cell.isWinner
                      ? `2px solid ${VIBE_COLOR.gold}`
                      : `1px solid ${VIBE_COLOR.border}`,
                    boxShadow: cell.isWinner
                      ? `0 20px 50px rgba(0, 0, 0, 0.55), 0 0 ${Math.round(36 * winnerFocus + 16)}px rgba(245, 184, 61, 0.32)`
                      : "0 14px 32px rgba(0, 0, 0, 0.35)",
                    opacity: p * dimOthers,
                    scale: `${(0.94 + 0.06 * p) * winScale}`,
                    translate: `0px ${(1 - p) * 20}px`,
                  }}
                >
                  {/* 顶部标签行 */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "6px 14px",
                        borderRadius: 999,
                        background: cell.softBg,
                        border: `1px solid ${cell.isWinner ? VIBE_COLOR.gold : "rgba(148,163,184,0.22)"}`,
                        fontFamily: VIBE_FONT.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: cell.accent,
                      }}
                    >
                      <CellIcon id={cell.id} color={cell.accent} />
                      <span>{cell.tag}</span>
                    </div>

                    {cell.isWinner && (
                      <div
                        style={{
                          padding: "5px 14px",
                          borderRadius: 999,
                          background: VIBE_COLOR.gold,
                          color: "#110B02",
                          fontFamily: VIBE_FONT.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                        }}
                      >
                        ★ 目标象限
                      </div>
                    )}
                  </div>

                  {/* 下半部分：大标题 + 一句话说明 + 矢量小动效图 */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginTop: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 44,
                          fontWeight: 900,
                          color: cell.isWinner ? VIBE_COLOR.goldLight : VIBE_COLOR.textPrimary,
                          lineHeight: 1.15,
                        }}
                      >
                        {cell.title}
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          fontSize: 23,
                          lineHeight: 1.4,
                          color: cell.isWinner ? "#E2E8F0" : VIBE_COLOR.textSecondary,
                        }}
                      >
                        {cell.desc}
                      </div>
                    </div>

                    <MiniDiagram id={cell.id} progress={p} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 底部横轴（探索广度） */}
          <div
            style={{
              height: 46,
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 12px",
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 600, color: VIBE_COLOR.textMuted }}>探索少</span>
            <div style={{ flex: 1, height: 2, margin: "0 20px", background: `linear-gradient(90deg, rgba(148,163,184,0.2), ${VIBE_COLOR.cyan})` }} />
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: VIBE_COLOR.cyan }}>探索广度（试得多）</span>
              <ArrowRight size={22} color={VIBE_COLOR.cyan} weight="bold" />
            </div>
          </div>
        </div>
      </div>
    </Stage2D>
  );
};
