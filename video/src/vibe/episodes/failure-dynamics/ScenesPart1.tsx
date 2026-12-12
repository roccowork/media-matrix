// 第 2 集《失败的临界点》快切镜头 01–08（每镜独立全屏构图，3～5秒必切换，拒绝视觉疲劳）
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WarningOctagon, Question, Flame, Skull } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { EP2_SHOT_MAP } from "./timelineData";

// ── 镜 01：0秒暴击！名言卡片裂纹被红斜杠劈碎 ──
export const Shot01MythBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[1];

  const cardIn = spring({ frame, fps, config: VIBE_SPRING.snappy });
  const slashP = interpolate(frame, [Math.round(1.05 * fps), Math.round(1.38 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: VIBE_EASE.out,
  });
  const shakeX = slashP > 0 && slashP < 0.9 ? Math.sin(frame * 2.8) * 14 * (1 - slashP) : 0;

  return (
    <Stage2D kicker="EP.02 · 01 / 打破迷思" badge="MYTH BUSTED" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          translate: `${shakeX}px 0px`,
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "64px 110px",
            borderRadius: 28,
            background: "linear-gradient(145deg, rgba(30, 41, 68, 0.88), rgba(11, 17, 32, 0.95))",
            border: `2px solid ${slashP > 0.2 ? VIBE_COLOR.coral : VIBE_COLOR.gold}`,
            boxShadow:
              slashP > 0.2
                ? "0 24px 70px rgba(251, 113, 133, 0.28)"
                : `0 24px 70px rgba(245, 184, 61, 0.24)`,
            opacity: cardIn,
            scale: `${0.88 + 0.12 * cardIn}`,
          }}
        >
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 20, letterSpacing: "0.22em", color: VIBE_COLOR.textMuted, textAlign: "center", marginBottom: 18 }}>
            POPULAR MYTH · 鸡汤名言
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              letterSpacing: "0.06em",
              color: slashP > 0.3 ? "rgba(248,250,252,0.42)" : VIBE_COLOR.goldLight,
              whiteSpace: "nowrap",
            }}
          >
            「失败乃成功之母」
          </div>

          {/* 粗红斜杠一刀劈碎 */}
          <svg viewBox="0 0 1100 300" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}>
            <line
              x1="40"
              y1="260"
              x2={40 + 1020 * slashP}
              y2={260 - 220 * slashP}
              stroke={VIBE_COLOR.coral}
              strokeWidth="14"
              strokeLinecap="round"
            />
          </svg>

          {slashP > 0.5 && (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: -24,
                padding: "10px 26px",
                borderRadius: 12,
                background: VIBE_COLOR.coral,
                color: "#1B0408",
                fontFamily: VIBE_FONT.mono,
                fontSize: 26,
                fontWeight: 900,
                rotate: "6deg",
                boxShadow: "0 12px 30px rgba(251,113,133,0.45)",
              }}
            >
              FALSE · 半真半假
            </div>
          )}
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 02：上下双轨赛跑：同样连败 5 次，第 6 次命运骤分 ──
export const Shot02DualRace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[2];

  const fails = [0.45, 0.85, 1.25, 1.65, 2.05];
  const sixthP = spring({ frame: frame - Math.round(2.7 * fps), fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 02 / 现实反差" badge="5 FAILURES → 2 OUTCOMES" accent="balanced" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36 }}>
        {[
          { label: "PERSON A · 最终翻盘", win: true },
          { label: "PERSON B · 彻底出局", win: false },
        ].map((row) => (
          <div
            key={row.label}
            style={{
              padding: "36px 48px",
              borderRadius: 24,
              background: row.win && sixthP > 0.2 ? "linear-gradient(135deg, rgba(46,35,16,0.92), rgba(13,20,36,0.95))" : VIBE_COLOR.bgPanel,
              border: `2px solid ${row.win && sixthP > 0.2 ? VIBE_COLOR.gold : VIBE_COLOR.border}`,
              boxShadow: row.win && sixthP > 0.2 ? `0 0 42px ${VIBE_COLOR.goldGlow}` : "0 16px 36px rgba(0,0,0,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ width: 280 }}>
              <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 16, color: row.win ? VIBE_COLOR.gold : VIBE_COLOR.textMuted }}>
                {row.label}
              </div>
              <div style={{ fontSize: 34, fontWeight: 900, marginTop: 6, color: row.win ? VIBE_COLOR.textPrimary : VIBE_COLOR.textSecondary }}>
                {row.win ? "连败五次后" : "同样连败五次"}
              </div>
            </div>

            {/* 5 个红叉 + 第 6 次结果 */}
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              {fails.map((sec, idx) => {
                const p = spring({ frame: frame - Math.round(sec * fps), fps, config: VIBE_SPRING.snappy });
                return (
                  <div
                    key={idx}
                    style={{
                      width: 108,
                      height: 108,
                      borderRadius: 18,
                      background: VIBE_COLOR.coralSoft,
                      border: `1.5px solid ${VIBE_COLOR.coral}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: p,
                      scale: `${0.75 + 0.25 * p}`,
                    }}
                  >
                    <span style={{ fontSize: 38, fontWeight: 900, color: VIBE_COLOR.coral }}>✕</span>
                    <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 14, color: VIBE_COLOR.textSecondary }}>#{idx + 1}</span>
                  </div>
                );
              })}

              {/* 第 6 次命运节点 */}
              <div
                style={{
                  width: 240,
                  height: 108,
                  borderRadius: 18,
                  background: row.win ? `linear-gradient(135deg, ${VIBE_COLOR.goldDeep}, ${VIBE_COLOR.gold})` : "rgba(30, 41, 59, 0.65)",
                  border: `2px solid ${row.win ? VIBE_COLOR.goldLight : "rgba(148,163,184,0.28)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  opacity: sixthP,
                  scale: `${0.8 + 0.2 * sixthP}`,
                  boxShadow: row.win ? `0 0 36px ${VIBE_COLOR.goldGlow}` : undefined,
                }}
              >
                {row.win ? <Flame size={34} weight="fill" color="#140C02" /> : <Skull size={34} weight="duotone" color={VIBE_COLOR.textMuted} />}
                <span style={{ fontSize: 32, fontWeight: 900, color: row.win ? "#140C02" : VIBE_COLOR.textMuted }}>
                  {row.win ? "突然翻盘" : "彻底出局"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Stage2D>
  );
};

// ── 镜 03：全屏巨型跳字面板（776,721 & 58,111） ──
export const Shot03Dataset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[3];

  const p1 = interpolate(frame, [4, Math.round(1.1 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });
  const p2 = interpolate(frame, [Math.round(1.6 * fps), Math.round(2.7 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 03 / NATURE 实证样本" badge="YIN ET AL. · NATURE 2019" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center" }}>
        {[
          { tag: "NIH R01 GRANTS · 1985–2015", num: Math.round(776721 * p1).toLocaleString("en-US"), label: "份科研经费申请", sub: "覆盖 139,091 位科研人员", color: VIBE_COLOR.cyan, p: p1 },
          { tag: "VENTURE-BACKED · 1970–2016", num: Math.round(58111 * p2).toLocaleString("en-US"), label: "家风投创业公司", sub: "覆盖 253,579 位创业者", color: VIBE_COLOR.goldLight, p: p2 },
        ].map((item) => (
          <div
            key={item.tag}
            style={{
              height: 460,
              borderRadius: 28,
              padding: "48px 52px",
              background: VIBE_COLOR.bgPanel,
              border: `1.5px solid ${item.color}66`,
              boxShadow: `0 24px 60px rgba(0,0,0,0.45)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: Math.max(0.15, item.p),
              scale: `${0.94 + 0.06 * item.p}`,
            }}
          >
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, letterSpacing: "0.14em", color: item.color }}>{item.tag}</div>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 122, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: item.color, lineHeight: 1 }}>
              {item.num}
            </div>
            <div>
              <div style={{ fontSize: 42, fontWeight: 900, color: VIBE_COLOR.textPrimary }}>{item.label}</div>
              <div style={{ fontSize: 24, color: VIBE_COLOR.textSecondary, marginTop: 8 }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </Stage2D>
  );
};

// ── 镜 04：双柱咔哒齐平（赢家和输家败仗一样多） ──
export const Shot04EqualFailures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[4];

  const barP = interpolate(frame, [6, Math.round(1.5 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });
  const eqP = spring({ frame: frame - Math.round(1.65 * fps), fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 04 / 第一个反常识真相" badge="TOTAL FAILURES ≈ EQUAL" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 10, fontSize: 56, fontWeight: 900, textAlign: "center" }}>
        赢家和输家，前期吃的败仗<span style={{ color: VIBE_COLOR.goldLight }}>几乎一样多</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 180, paddingBottom: 56, position: "relative" }}>
        {/* 水平对齐虚线 */}
        <div
          style={{
            position: "absolute",
            left: "18%",
            right: "18%",
            bottom: 56 + 340,
            borderTop: `2.5px dashed ${VIBE_COLOR.gold}`,
            opacity: eqP,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 56 + 318,
            translate: "-50% 0px",
            padding: "8px 24px",
            borderRadius: 999,
            background: VIBE_COLOR.gold,
            color: "#110B02",
            fontFamily: VIBE_FONT.mono,
            fontSize: 24,
            fontWeight: 900,
            opacity: eqP,
            scale: `${0.8 + 0.2 * eqP}`,
          }}
        >
          STATISTICALLY EQUAL · 无显著差异
        </div>

        {[
          { label: "最终成功者", color: VIBE_COLOR.gold, h: 340 },
          { label: "最终放弃者", color: VIBE_COLOR.textSecondary, h: 340 },
        ].map((b) => (
          <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 220,
                height: b.h * barP,
                borderRadius: "20px 20px 6px 6px",
                background: `linear-gradient(180deg, ${b.color}, rgba(15,23,42,0.5))`,
                border: `2px solid ${b.color}`,
                boxShadow: b.color === VIBE_COLOR.gold ? `0 0 36px ${VIBE_COLOR.goldGlow}` : undefined,
              }}
            />
            <div style={{ fontSize: 34, fontWeight: 800, color: VIBE_COLOR.textPrimary }}>{b.label}</div>
          </div>
        ))}
      </div>
    </Stage2D>
  );
};

// ── 镜 05：极简大字问号标靶（真正决定生死的不是谁更能扛） ──
export const Shot05Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[5];
  const p = spring({ frame, fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 05 / 核心追问" badge="NOT PERSISTENCE ALONE" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: p, scale: `${0.9 + 0.1 * p}` }}>
        <div style={{ width: 120, height: 120, borderRadius: "50%", background: VIBE_COLOR.goldSoft, border: `2px solid ${VIBE_COLOR.gold}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 50px ${VIBE_COLOR.goldGlow}` }}>
          <Question size={64} weight="bold" color={VIBE_COLOR.goldLight} />
        </div>
        <div style={{ marginTop: 36, fontSize: 96, fontWeight: 900, letterSpacing: "0.04em", color: VIBE_COLOR.textPrimary }}>
          那到底<span style={{ color: VIBE_COLOR.goldLight }}>差在哪？</span>
        </div>
        <div style={{ marginTop: 18, fontFamily: VIBE_FONT.mono, fontSize: 22, color: VIBE_COLOR.textMuted, letterSpacing: "0.18em" }}>
          SAME EFFORT · SAME FAILURES · OPPOSITE FATES
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 06：极限放大 TRY #02，两条轨迹瞬间分叉 ──
export const Shot06Try2Diverge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[6];
  const splitP = interpolate(frame, [Math.round(1.1 * fps), Math.round(2.7 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 06 / 早期预警信号" badge="DIVERGENCE AT TRY #02" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 6, fontSize: 54, fontWeight: 900 }}>
        不用等十年，早在<span style={{ color: VIBE_COLOR.goldLight }}>第 2 次尝试</span>就分叉了
      </div>
      <div style={{ flex: 1, marginTop: 20, borderRadius: 24, background: VIBE_COLOR.bgPanel, border: `1px solid ${VIBE_COLOR.border}`, position: "relative", overflow: "hidden" }}>
        <svg viewBox="0 0 1680 560" width="100%" height="100%">
          {/* 纵向 TRY #02 放大标尺 */}
          <rect x="460" y="30" width="140" height="500" rx="16" fill="rgba(245,184,61,0.08)" stroke={VIBE_COLOR.gold} strokeDasharray="6 6" />
          <text x="530" y="74" textAnchor="middle" fill={VIBE_COLOR.goldLight} fontSize="22" fontWeight="800" fontFamily={VIBE_FONT.mono}>
            TRY #02
          </text>

          {/* 起步重合段 (120 -> 530) */}
          <line x1="120" y1="300" x2="530" y2="300" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <circle cx="120" cy="300" r="10" fill="#94A3B8" />
          <text x="120" y="348" textAnchor="middle" fill={VIBE_COLOR.textMuted} fontSize="18" fontFamily={VIBE_FONT.mono}>TRY #01</text>

          {/* 上行金色进化曲线 */}
          <path
            d="M 530 300 C 780 280, 1020 140, 1520 82"
            fill="none"
            stroke={VIBE_COLOR.goldLight}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="1100"
            strokeDashoffset={1100 * (1 - splitP)}
          />
          {/* 下行暗红泥潭曲线 */}
          <path
            d="M 530 300 C 780 325, 1060 410, 1520 456"
            fill="none"
            stroke={VIBE_COLOR.coral}
            strokeWidth="7"
            strokeDasharray="12 10"
            opacity={Math.max(0.15, splitP)}
          />
          <circle cx="530" cy="300" r="14" fill={VIBE_COLOR.goldLight} />
        </svg>

        <div style={{ position: "absolute", right: 64, top: 82, opacity: splitP, padding: "10px 22px", borderRadius: 12, background: VIBE_COLOR.goldSoft, border: `1.5px solid ${VIBE_COLOR.gold}`, color: VIBE_COLOR.goldLight, fontSize: 28, fontWeight: 900 }}>
          ↗ 每次迭代跃升 → 最终成功
        </div>
        <div style={{ position: "absolute", right: 64, bottom: 86, opacity: splitP, padding: "10px 22px", borderRadius: 12, background: VIBE_COLOR.coralSoft, border: `1.5px solid ${VIBE_COLOR.coral}`, color: VIBE_COLOR.coral, fontSize: 26, fontWeight: 800 }}>
          ↘ 质量原地踏步 → 永久出局
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 07：全屏相变图：激光虚线劈开「进化区」与「泥潭区」 ──
export const Shot07TippingPoint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[7];
  const laserP = interpolate(frame, [4, Math.round(1.1 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 07 / 科学模型核心" badge="PHASE TRANSITION" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", padding: "16px 0" }}>
        {/* 上半部：进化区 */}
        <div
          style={{
            flex: 1,
            borderRadius: "24px 24px 8px 8px",
            background: "linear-gradient(180deg, rgba(245,184,61,0.18) 0%, rgba(245,184,61,0.04) 100%)",
            border: `1.5px solid rgba(245,184,61,0.45)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 72px",
          }}
        >
          <div>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, color: VIBE_COLOR.gold, letterSpacing: "0.16em" }}>REGION OF PROGRESSION</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: VIBE_COLOR.goldLight, marginTop: 6 }}>进化翻盘区</div>
          </div>
          <div style={{ fontSize: 28, color: VIBE_COLOR.textPrimary, fontWeight: 700 }}>系统性逼近成功 · 每次都在变强</div>
        </div>

        {/* 中间刺眼激光临界线 */}
        <div style={{ height: 54, display: "flex", alignItems: "center", position: "relative" }}>
          <div
            style={{
              width: `${laserP * 100}%`,
              height: 5,
              borderRadius: 3,
              background: `linear-gradient(90deg, ${VIBE_COLOR.cyan}, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`,
              boxShadow: `0 0 28px ${VIBE_COLOR.goldGlow}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              translate: "-50% 0px",
              padding: "8px 30px",
              borderRadius: 999,
              background: "#0B1120",
              border: `2px solid ${VIBE_COLOR.goldLight}`,
              boxShadow: `0 0 32px ${VIBE_COLOR.goldGlow}`,
              fontFamily: VIBE_FONT.mono,
              fontSize: 24,
              fontWeight: 900,
              color: VIBE_COLOR.goldLight,
              whiteSpace: "nowrap",
              opacity: laserP,
            }}
          >
            ⚡ TIPPING POINT · 失败的临界点
          </div>
        </div>

        {/* 下半部：泥潭区 */}
        <div
          style={{
            flex: 1,
            borderRadius: "8px 8px 24px 24px",
            background: "linear-gradient(180deg, rgba(251,113,133,0.06) 0%, rgba(251,113,133,0.18) 100%)",
            border: `1.5px solid rgba(251,113,133,0.40)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 72px",
          }}
        >
          <div>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, color: VIBE_COLOR.coral, letterSpacing: "0.16em" }}>REGION OF STAGNATION</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: VIBE_COLOR.coral, marginTop: 6 }}>停滞泥潭区</div>
          </div>
          <div style={{ fontSize: 28, color: VIBE_COLOR.textSecondary, fontWeight: 700 }}>盲目原地打转 · 越试越绝望</div>
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 08：双红标警示卡片砸出 ──
export const Shot08TwoErrors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[8];
  const e1 = spring({ frame: frame - Math.round(0.65 * fps), fps, config: VIBE_SPRING.snappy });
  const e2 = spring({ frame: frame - Math.round(1.35 * fps), fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 08 / 泥潭区诊断" badge="2 FATAL ERRORS" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center" }}>
        {[
          { code: "ERROR 01", title: "全盘推翻重来", desc: "一失败就把好底子一起扔掉", p: e1 },
          { code: "ERROR 02", title: "出手越拖越慢", desc: "两次尝试之间犹豫拖延", p: e2 },
        ].map((err) => (
          <div
            key={err.code}
            style={{
              height: 400,
              borderRadius: 28,
              padding: "44px 48px",
              background: "linear-gradient(155deg, rgba(46, 16, 24, 0.90), rgba(13, 18, 32, 0.95))",
              border: `2px solid ${VIBE_COLOR.coral}`,
              boxShadow: "0 24px 60px rgba(251, 113, 133, 0.22)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: err.p,
              scale: `${0.85 + 0.15 * err.p}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 24, fontWeight: 900, color: VIBE_COLOR.coral }}>{err.code}</span>
              <WarningOctagon size={44} weight="duotone" color={VIBE_COLOR.coral} />
            </div>
            <div style={{ fontSize: 62, fontWeight: 900, color: VIBE_COLOR.textPrimary }}>{err.title}</div>
            <div style={{ fontSize: 28, color: "#FECDD3", fontWeight: 600 }}>{err.desc}</div>
          </div>
        ))}
      </div>
    </Stage2D>
  );
};
