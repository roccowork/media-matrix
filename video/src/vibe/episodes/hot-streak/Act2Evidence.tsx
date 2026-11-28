// 第 2 幕：大样本实证热力矩阵（第 7–13 句）
// 随配音逐拍推进：20,040/4,337/2,128 数字计数 → 标注普通人占绝大多数 → AI 深度扫描光幕 → 随机高光陆续点燃 → 4-5年均值高亮 → 早发 vs 晚成对照
import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Cpu } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { ACT_MAP, getActiveSubtitle, lineStart } from "./timelineData";

type TrackRow = {
  id: string;
  role: "SCI" | "DIR" | "ART";
  isFamous?: boolean;
  hotStart: number;
  hotLen: number;
  highlightTag?: string;
};

const ROWS: TrackRow[] = Array.from({ length: 16 }, (_, i) => {
  const roles: TrackRow["role"][] = ["SCI", "SCI", "DIR", "SCI", "ART"];
  const role = roles[i % roles.length];
  const num = String(1042 + Math.floor(random(`v2-id-${i}`) * 18900)).padStart(5, "0");

  if (i === 2) {
    return { id: `${role} #${num}`, role, hotStart: 0.06, hotLen: 0.14, highlightTag: "刚入行就爆发 · EARLY" };
  }
  if (i === 5) {
    return { id: `${role} #${num}`, role, isFamous: true, hotStart: 0.44, hotLen: 0.14 };
  }
  if (i === 12) {
    return { id: `${role} #${num}`, role, hotStart: 0.74, hotLen: 0.14, highlightTag: "厚积薄发 · 晚成 · LATE" };
  }
  return {
    id: `${role} #${num}`,
    role,
    isFamous: i === 10,
    hotStart: 0.14 + random(`v2-hs-${i}`) * 0.62,
    hotLen: 0.1 + random(`v2-hl-${i}`) * 0.055,
  };
});

const ROLE_COLOR: Record<TrackRow["role"], string> = {
  SCI: VIBE_COLOR.cyan,
  DIR: "#A78BFA",
  ART: "#F472B6",
};

const formatNum = (n: number) => Math.round(n).toLocaleString("en-US");

export const Act2Evidence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act = ACT_MAP.act2;
  const sub = getActiveSubtitle(act, frame);

  const f7 = lineStart(act, 7);
  const f8 = lineStart(act, 8);
  const f9 = lineStart(act, 9);
  const f10 = lineStart(act, 10);
  const f11 = lineStart(act, 11);
  const f12 = lineStart(act, 12);
  const f13 = lineStart(act, 13);

  const headerIn = spring({ frame, fps, config: VIBE_SPRING.smooth });

  // 句 7：三组样本量计数器快速滚动
  const countP = interpolate(frame, [f7, f7 + 2.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 句 8：普通人 vs 名人标签显现
  const ordinaryBadgeP = interpolate(frame, [f8, f8 + 0.5 * fps, f9 - 0.2 * fps, f9 + 0.4 * fps], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 句 9：AI 深度扫描光幕从左到右扫过全部轨道
  const aiScanX = interpolate(frame, [f9, f9 + 3.4 * fps], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.inOut,
  });
  const aiScanAlpha = interpolate(frame, [f9 - 4, f9 + 12, f9 + 3.1 * fps, f9 + 3.7 * fps], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 句 12-13：随机性回扫 + 早发/晚成两行重点聚焦
  const compareFocus = interpolate(frame, [f13, f13 + 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 顶部标题随叙事阶段自动更新（精简不重复字幕）
  let topEyebrow = "EMPIRICAL DATASET · 实证研究样本";
  let mainTitle: React.ReactNode = (
    <>
      跨越三类行业的<span style={{ color: VIBE_COLOR.goldLight }}>生涯大数据</span>
    </>
  );
  if (frame >= f9 && frame < f10) {
    topEyebrow = "DEEP LEARNING ANALYSIS · 深度学习解析";
    mainTitle = (
      <>
        AI 通读每一件作品的<span style={{ color: VIBE_COLOR.cyan }}>风格与轨迹</span>
      </>
    );
  } else if (frame >= f10 && frame < f12) {
    topEyebrow = "UNIVERSAL HOT STREAK · 普遍规律";
    mainTitle = (
      <>
        绝大多数人，都藏着<span style={{ color: VIBE_COLOR.goldLight }}>4–5 年高光期</span>
      </>
    );
  } else if (frame >= f12) {
    topEyebrow = "RANDOM ONSET · 反直觉分布";
    mainTitle = (
      <>
        人人都有高光期，但时间<span style={{ color: VIBE_COLOR.goldLight }}>毫无规律</span>
      </>
    );
  }

  return (
    <Stage2D
      kicker="EP.01 · 02 / 大规模样本证据"
      badge="LIU ET AL. · NATURE 2018 & 2021"
      accent="balanced"
      subtitle={sub.text}
      subtitleHighlight={sub.highlight}
    >
      {/* 顶部标题 + 三组等宽数字计数器 */}
      <div
        style={{
          marginTop: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerIn,
          translate: `0px ${(1 - headerIn) * 18}px`,
        }}
      >
        <div>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, letterSpacing: "0.14em", color: VIBE_COLOR.cyan, marginBottom: 6 }}>
            {topEyebrow}
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "0.02em", lineHeight: 1.15 }}>{mainTitle}</div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {[
            { label: "科学家", value: 20040, color: VIBE_COLOR.cyan },
            { label: "电影导演", value: 4337, color: "#A78BFA" },
            { label: "视觉艺术家", value: 2128, color: "#F472B6" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                minWidth: 168,
                padding: "12px 20px",
                borderRadius: 14,
                background: VIBE_COLOR.bgPanel,
                border: `1px solid ${VIBE_COLOR.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: stat.color }} />
                <span style={{ fontSize: 16, color: VIBE_COLOR.textSecondary, fontWeight: 600 }}>{stat.label}</span>
              </div>
              <div
                style={{
                  fontFamily: VIBE_FONT.mono,
                  fontSize: 32,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: VIBE_COLOR.textPrimary,
                  marginTop: 4,
                }}
              >
                {formatNum(stat.value * countP)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 中央仪器矩阵面板 */}
      <div
        style={{
          position: "relative",
          flex: 1,
          marginTop: 22,
          borderRadius: 22,
          padding: "20px 36px 24px",
          background: "linear-gradient(180deg, rgba(13, 20, 36, 0.80) 0%, rgba(7, 11, 21, 0.90) 100%)",
          border: `1px solid ${VIBE_COLOR.border}`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* 表头刻度 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            paddingBottom: 12,
            marginBottom: 8,
            borderBottom: `1px solid ${VIBE_COLOR.border}`,
            fontFamily: VIBE_FONT.mono,
            fontSize: 15,
            color: VIBE_COLOR.textMuted,
            letterSpacing: "0.1em",
          }}
        >
          <div style={{ width: 180 }}>SAMPLE ID</div>
          <div style={{ flex: 1, display: "flex", justifyContent: "space-between", paddingRight: 10 }}>
            <span>入行 · 0%</span>
            <span>25%</span>
            <span>职业生涯中段 · 50%</span>
            <span>75%</span>
            <span>退休 · 100%</span>
          </div>
        </div>

        {/* 16 行职业生涯轨道 */}
        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* 句 9：AI 深度学习青色扫描光幕 */}
          {aiScanAlpha > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: `calc(180px + (100% - 180px) * ${aiScanX / 100})`,
                top: -6,
                bottom: -6,
                width: 110,
                translate: "-100% 0px",
                background: "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.24) 94%, rgba(56, 189, 248, 0.95) 100%)",
                opacity: aiScanAlpha,
                pointerEvents: "none",
                zIndex: 8,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: 12,
                  top: 8,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(6, 14, 28, 0.92)",
                  border: `1px solid ${VIBE_COLOR.cyan}`,
                  color: VIBE_COLOR.cyan,
                  fontFamily: VIBE_FONT.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <Cpu size={16} weight="duotone" />
                AI EMBEDDING SCAN
              </div>
            </div>
          )}

          {/* 句 8：普通人占绝大多数提示浮标 */}
          {ordinaryBadgeP > 0.01 && (
            <div
              style={{
                position: "absolute",
                right: 18,
                top: 14,
                padding: "8px 18px",
                borderRadius: 10,
                background: "rgba(15, 23, 42, 0.92)",
                border: `1px solid ${VIBE_COLOR.borderStrong}`,
                color: VIBE_COLOR.textPrimary,
                fontSize: 18,
                fontWeight: 600,
                opacity: ordinaryBadgeP,
                zIndex: 7,
              }}
            >
              绝大多数为无名普通从业者 · 非仅历史名人
            </div>
          )}

          {ROWS.map((row, i) => {
            const rowIn = interpolate(frame, [f7 + i * 2, f7 + 16 + i * 2], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: VIBE_EASE.out,
            });
            // 句 10 起依次点燃每行的高光段
            const hotIn = spring({ frame: frame - (f10 + Math.round(i * 3.2)), fps, config: VIBE_SPRING.snappy });
            const isFeatured = Boolean(row.highlightTag);
            const dimForCompare = compareFocus > 0 && !isFeatured ? 1 - compareFocus * 0.58 : 1;

            // 句 11：平均 4-5 年时对所有高光段加一次微脉冲
            const meanPulse =
              frame >= f11 && frame < f12
                ? 1 + 0.14 * Math.sin(((frame - f11) / fps) * 6)
                : 1;

            return (
              <div
                key={row.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 28,
                  opacity: rowIn * dimForCompare,
                }}
              >
                <div
                  style={{
                    width: 180,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: VIBE_FONT.mono,
                    fontSize: 15,
                    color: isFeatured && compareFocus > 0.2 ? VIBE_COLOR.goldLight : row.isFamous && frame < f10 ? VIBE_COLOR.textPrimary : VIBE_COLOR.textMuted,
                    fontWeight: isFeatured ? 700 : 500,
                  }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: ROLE_COLOR[row.role] }} />
                  <span>{row.id}</span>
                </div>

                <div
                  style={{
                    position: "relative",
                    flex: 1,
                    height: isFeatured && compareFocus > 0.2 ? 16 : 11,
                    borderRadius: 999,
                    background:
                      row.isFamous && frame >= f8 && frame < f10
                        ? "rgba(245, 184, 61, 0.22)"
                        : "rgba(30, 41, 59, 0.54)",
                    border:
                      isFeatured && compareFocus > 0.2
                        ? "1px solid rgba(245, 184, 61, 0.5)"
                        : "1px solid rgba(148, 163, 184, 0.08)",
                  }}
                >
                  {/* 高光热力段 */}
                  <div
                    style={{
                      position: "absolute",
                      left: `${row.hotStart * 100}%`,
                      top: -1,
                      bottom: -1,
                      width: `${row.hotLen * 100 * hotIn}%`,
                      borderRadius: 999,
                      background: isFeatured && compareFocus > 0.2
                        ? `linear-gradient(90deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`
                        : `linear-gradient(90deg, rgba(217, 138, 22, 0.85), rgba(245, 184, 61, 0.95), rgba(255, 226, 154, 0.9))`,
                      boxShadow:
                        isFeatured && compareFocus > 0.2
                          ? `0 0 24px ${VIBE_COLOR.goldGlow}, 0 0 8px ${VIBE_COLOR.goldLight}`
                          : `0 0 ${Math.round(10 * meanPulse)}px rgba(245, 184, 61, 0.34)`,
                    }}
                  />

                  {/* 早发 vs 晚成标注胶囊 */}
                  {row.highlightTag && (
                    <div
                      style={{
                        position: "absolute",
                        left: row.hotStart < 0.5 ? `${(row.hotStart + row.hotLen) * 100 + 1.5}%` : undefined,
                        right: row.hotStart >= 0.5 ? `${(1 - row.hotStart) * 100 + 1.5}%` : undefined,
                        top: "50%",
                        translate: "0px -50%",
                        opacity: compareFocus,
                        padding: "3px 13px",
                        borderRadius: 6,
                        background: "rgba(245, 184, 61, 0.18)",
                        border: `1px solid ${VIBE_COLOR.gold}`,
                        fontSize: 15,
                        fontWeight: 700,
                        color: VIBE_COLOR.goldLight,
                        whiteSpace: "nowrap",
                        zIndex: 6,
                      }}
                    >
                      {row.highlightTag}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Stage2D>
  );
};
