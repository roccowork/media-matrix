// 第 6 幕：2×2 探索 vs 聚焦行动自测象限（第 27–31 句，随配音逐格动态聚焦）
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Compass, Target, HourglassMedium, WarningCircle, ArrowUpRight, ArrowRight } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

type CellData = {
  id: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  lineId: number;
  tag: string;
  title: string;
  desc: string;
  accent: string;
  softBg: string;
  isWinner?: boolean;
};

const CELLS: CellData[] = [
  {
    id: "top-left",
    lineId: 30,
    tag: "探索少 · 过早收拢",
    title: "小心挖错坑",
    desc: "一头扎进窄赛道，努力全砸在低天花板上",
    accent: VIBE_COLOR.coral,
    softBg: VIBE_COLOR.coralSoft,
  },
  {
    id: "top-right",
    lineId: 31,
    tag: "先探索 · 再聚焦",
    title: "接住高光期",
    desc: "广度试错找准信号，集中火力引爆 4–5 年巅峰",
    accent: VIBE_COLOR.goldLight,
    softBg: VIBE_COLOR.goldSoft,
    isWinner: true,
  },
  {
    id: "bottom-left",
    lineId: 28,
    tag: "探索少 · 没收拢",
    title: "停在原地",
    desc: "既没试过新方向，也没积累深度作品",
    accent: VIBE_COLOR.textSecondary,
    softBg: "rgba(148, 163, 184, 0.12)",
  },
  {
    id: "bottom-right",
    lineId: 29,
    tag: "一直试 · 没收拢",
    title: "永远在热身",
    desc: "什么都浅尝辄止，该挑一个方向深入了",
    accent: VIBE_COLOR.cyan,
    softBg: VIBE_COLOR.cyanSoft,
  },
];

const MiniDiagram: React.FC<{ id: CellData["id"]; progress: number }> = ({ id, progress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / fps) * 2.2;

  return (
    <svg width="160" height="84" viewBox="0 0 160 84" style={{ overflow: "visible", flexShrink: 0 }}>
      <rect x="0" y="0" width="160" height="84" rx="12" fill="rgba(6, 10, 19, 0.65)" stroke="rgba(148,163,184,0.16)" />
      {id === "bottom-left" && (
        <>
          <circle cx="80" cy="42" r={16 + Math.sin(t) * 2} fill="none" stroke="rgba(148,163,184,0.25)" strokeDasharray="3 3" />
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
          <line x1="80" y1="14" x2="80" y2={14 + 54 * progress} stroke={VIBE_COLOR.coral} strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy={14 + 54 * progress} r="5.5" fill={VIBE_COLOR.coral} />
          <path d="M 60 66 L 100 66" stroke="rgba(251,113,133,0.45)" strokeWidth="2" strokeDasharray="4 3" />
        </>
      )}
      {id === "top-right" && (
        <>
          <path d="M 18 42 Q 42 16 68 38" fill="none" stroke="rgba(245,184,61,0.45)" strokeWidth="2" />
          <path d="M 18 42 Q 44 68 68 44" fill="none" stroke="rgba(245,184,61,0.45)" strokeWidth="2" />
          <path d="M 18 42 L 68 42" fill="none" stroke="rgba(245,184,61,0.6)" strokeWidth="2" />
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

const CellIcon: React.FC<{ id: CellData["id"]; color: string }> = ({ id, color }) => {
  const props = { size: 28, weight: "duotone" as const, color };
  if (id === "bottom-left") return <HourglassMedium {...props} />;
  if (id === "bottom-right") return <Compass {...props} />;
  if (id === "top-left") return <WarningCircle {...props} />;
  return <Target {...props} />;
};

export const Act6Matrix2x2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act6;
  const sub = getActiveSubtitle(act, frame);

  const f28 = lineStart(act, 28);
  const f29 = lineStart(act, 29);
  const f30 = lineStart(act, 30);
  const f31 = lineStart(act, 31);

  const headerIn = spring({ frame, fps, config: VIBE_SPRING.smooth });

  // 按当前念到的句子决定高亮哪个象限
  const activeId: CellData["id"] | "all" =
    frame >= f31 ? "top-right" : frame >= f30 ? "top-left" : frame >= f29 ? "bottom-right" : frame >= f28 ? "bottom-left" : "all";

  return (
    <Stage2D
      kicker="EP.01 · 06 / 2×2 行动自测模型"
      badge="EXPLORE × EXPLOIT"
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
            SELF-DIAGNOSIS MATRIX · 建议截图自测
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.15 }}>
            对照一下，你现在在<span style={{ color: VIBE_COLOR.goldLight }}>哪一格？</span>
          </div>
        </div>
        <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 17, color: VIBE_COLOR.textMuted, paddingBottom: 6 }}>
          * 基于论文结论延伸的行动自测框架
        </div>
      </div>

      <div style={{ flex: 1, marginTop: 26, display: "flex", gap: 22 }}>
        {/* 纵轴 */}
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

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 22 }}>
            {CELLS.map((cell, idx) => {
              const enterP = spring({ frame: frame - idx * 5, fps, config: VIBE_SPRING.smooth });
              const lineTrigger = lineStart(act, cell.lineId);
              const focusP = spring({ frame: frame - lineTrigger, fps, config: VIBE_SPRING.snappy });

              const isActive = activeId === cell.id;
              const isDimmed = activeId !== "all" && !isActive;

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
                    background:
                      cell.isWinner && isActive
                        ? "linear-gradient(145deg, rgba(46, 35, 16, 0.94) 0%, rgba(16, 22, 38, 0.96) 100%)"
                        : VIBE_COLOR.bgPanel,
                    border: isActive
                      ? `2px solid ${cell.isWinner ? VIBE_COLOR.gold : cell.accent}`
                      : `1px solid ${VIBE_COLOR.border}`,
                    boxShadow: isActive
                      ? `0 20px 50px rgba(0, 0, 0, 0.55), 0 0 40px ${cell.isWinner ? VIBE_COLOR.goldGlow : "rgba(56,189,248,0.20)"}`
                      : "0 14px 32px rgba(0, 0, 0, 0.35)",
                    opacity: enterP * (isDimmed ? 0.45 : 1),
                    scale: `${(0.95 + 0.05 * enterP) * (isActive ? 1.025 : 1)}`,
                    translate: `0px ${(1 - enterP) * 18}px`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "6px 14px",
                        borderRadius: 999,
                        background: cell.softBg,
                        border: `1px solid ${isActive ? cell.accent : "rgba(148,163,184,0.22)"}`,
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

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginTop: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 44,
                          fontWeight: 900,
                          color: cell.isWinner && isActive ? VIBE_COLOR.goldLight : VIBE_COLOR.textPrimary,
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
                          color: isActive ? "#E2E8F0" : VIBE_COLOR.textSecondary,
                        }}
                      >
                        {cell.desc}
                      </div>
                    </div>

                    <MiniDiagram id={cell.id} progress={Math.max(0.25, focusP)} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 横轴 */}
          <div style={{ height: 46, marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px" }}>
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
