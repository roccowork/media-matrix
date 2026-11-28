// 样板镜头 2：20,040 位科学家 · 论文级条形热力矩阵（彻底取代杂乱 3D 线团）
// 还原 Nature (2018) 核心数据可视化：整齐轨道 + 随机分布高光段 + 实时统计读数
import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage2D } from "../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../theme";

type TrackRow = {
  id: string;
  role: "SCI" | "DIR" | "ART";
  hotStart: number; // 0.06 ~ 0.78
  hotLen: number; // 0.10 ~ 0.16
  highlightTag?: string;
};

// 用 Remotion 的确定性 random(seed) 生成 16 行整齐的职业生涯热力轨道，并指定 2 行典型对比
const ROWS: TrackRow[] = Array.from({ length: 16 }, (_, i) => {
  const roles: TrackRow["role"][] = ["SCI", "SCI", "DIR", "SCI", "ART"];
  const role = roles[i % roles.length];
  const num = String(1042 + Math.floor(random(`id-${i}`) * 18900)).padStart(5, "0");

  // 第 3 行：刚入行就迎来高光；第 13 行：干了很多年才等到
  if (i === 2) {
    return { id: `${role} #${num}`, role, hotStart: 0.08, hotLen: 0.14, highlightTag: "刚入行就爆发" };
  }
  if (i === 12) {
    return { id: `${role} #${num}`, role, hotStart: 0.74, hotLen: 0.14, highlightTag: "厚积薄发 · 晚成" };
  }
  return {
    id: `${role} #${num}`,
    role,
    hotStart: 0.12 + random(`hs-${i}`) * 0.64,
    hotLen: 0.1 + random(`hl-${i}`) * 0.06,
  };
});

const ROLE_COLOR: Record<TrackRow["role"], string> = {
  SCI: VIBE_COLOR.cyan,
  DIR: "#A78BFA",
  ART: "#F472B6",
};

const formatNum = (n: number) => Math.round(n).toLocaleString("en-US");

export const SampleHeatmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: VIBE_SPRING.smooth });
  const countP = interpolate(frame, [6, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });

  // 顶部扫描标尺从左到右轻扫，展示高光出现位置的随机性
  const scanX = interpolate(frame, [30, 125], [4, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.inOut,
  });
  const scanOpacity = interpolate(frame, [26, 40, 120, 138], [0, 0.85, 0.85, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Stage2D
      kicker="EP.01 · 02 / 大规模样本证据"
      badge="LIU ET AL. · NATURE 2018"
      accent="balanced"
      subtitle="更反直觉的是：高光期什么时候来，几乎是随机的。"
      subtitleHighlight="几乎是随机的"
    >
      {/* 顶部标题 + 三组等宽数字读数卡片 */}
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
            EMPIRICAL DISTRIBUTION · 实证热力分布
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: "0.02em", lineHeight: 1.15 }}>
            人人都有高光期，但时间
            <span style={{ color: VIBE_COLOR.goldLight }}>毫无规律</span>
          </div>
        </div>

        {/* 样本量读数面板 */}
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
          padding: "22px 36px 26px",
          background: "linear-gradient(180deg, rgba(13, 20, 36, 0.80) 0%, rgba(7, 11, 21, 0.90) 100%)",
          border: `1px solid ${VIBE_COLOR.border}`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 面板内部表头刻度 */}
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
          <div style={{ width: 170 }}>SAMPLE ID</div>
          <div style={{ flex: 1, display: "flex", justifyContent: "space-between", paddingRight: 10 }}>
            <span>入行 · 0%</span>
            <span>25%</span>
            <span>职业生涯中段 · 50%</span>
            <span>75%</span>
            <span>退休 · 100%</span>
          </div>
        </div>

        {/* 16 行职业生涯条形热力轨道 */}
        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* 纵向随机分布扫描标尺 */}
          <div
            style={{
              position: "absolute",
              left: `calc(170px + (100% - 170px) * ${scanX / 100})`,
              top: -4,
              bottom: -4,
              width: 2,
              background: `linear-gradient(180deg, transparent, ${VIBE_COLOR.cyan}, transparent)`,
              opacity: scanOpacity,
              pointerEvents: "none",
              zIndex: 5,
            }}
          />

          {ROWS.map((row, i) => {
            const rowIn = interpolate(frame, [8 + i * 1.6, 22 + i * 1.6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: VIBE_EASE.out,
            });
            const hotDelay = 26 + i * 2.8;
            const hotIn = spring({ frame: frame - hotDelay, fps, config: VIBE_SPRING.snappy });
            const isFeatured = Boolean(row.highlightTag);

            return (
              <div
                key={row.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 28,
                  opacity: rowIn,
                }}
              >
                {/* 左侧等宽样本编号 */}
                <div
                  style={{
                    width: 170,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: VIBE_FONT.mono,
                    fontSize: 15,
                    color: isFeatured ? VIBE_COLOR.textPrimary : VIBE_COLOR.textMuted,
                    fontWeight: isFeatured ? 700 : 500,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: ROLE_COLOR[row.role],
                      opacity: isFeatured ? 1 : 0.6,
                    }}
                  />
                  <span>{row.id}</span>
                </div>

                {/* 右侧轨道条 */}
                <div
                  style={{
                    position: "relative",
                    flex: 1,
                    height: isFeatured ? 16 : 11,
                    borderRadius: 999,
                    background: isFeatured ? "rgba(30, 41, 59, 0.85)" : "rgba(30, 41, 59, 0.48)",
                    border: isFeatured ? "1px solid rgba(245, 184, 61, 0.38)" : "1px solid rgba(148, 163, 184, 0.08)",
                    overflow: "visible",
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
                      background: isFeatured
                        ? `linear-gradient(90deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`
                        : `linear-gradient(90deg, rgba(217, 138, 22, 0.85), rgba(245, 184, 61, 0.95), rgba(255, 226, 154, 0.9))`,
                      boxShadow: isFeatured
                        ? `0 0 22px ${VIBE_COLOR.goldGlow}, 0 0 8px ${VIBE_COLOR.goldLight}`
                        : `0 0 10px rgba(245, 184, 61, 0.30)`,
                    }}
                  />

                  {/* 典型对照行的浮动胶囊标注（早发 vs 晚成） */}
                  {row.highlightTag && (
                    <div
                      style={{
                        position: "absolute",
                        left: row.hotStart < 0.5 ? `${(row.hotStart + row.hotLen) * 100 + 1.5}%` : undefined,
                        right: row.hotStart >= 0.5 ? `${(1 - row.hotStart) * 100 + 1.5}%` : undefined,
                        top: "50%",
                        translate: "0px -50%",
                        opacity: spring({ frame: frame - 78, fps, config: VIBE_SPRING.smooth }),
                        padding: "3px 12px",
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
