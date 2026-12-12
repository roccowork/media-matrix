// 第 2 集《失败的临界点》快切镜头 16–24（2×2 行动自测 5 连拍 + 划掉伪命题 + 双仪表盘自检 + 终极金句定格）
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Skull, Compass, HourglassMedium, RocketLaunch, ArrowUpRight, ArrowRight, TrendUp, Timer } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { EP2_SHOT_MAP } from "./timelineData";

// ── 镜 16–20 共用的 2×2 失败结局自测矩阵（按 focus 参数实时高亮切换） ──
type MatrixFocus = "all" | "bl" | "br" | "tl" | "tr";

const MATRIX_CELLS: {
  id: Exclude<MatrixFocus, "all">;
  tag: string;
  title: string;
  desc: string;
  accent: string;
  soft: string;
  winner?: boolean;
}[] = [
  { id: "tl", tag: "微调底子 · 半年憋一次", title: "完美主义陷阱", desc: "反馈周期太长，还没试完三次窗口就关了", accent: "#FACC15", soft: "rgba(250,204,21,0.14)" },
  { id: "tr", tag: "留住底子 · 越试越快", title: "必然翻盘区", desc: "复用有效经验 + 高频迭代，跨过成功临界点", accent: VIBE_COLOR.goldLight, soft: VIBE_COLOR.goldSoft, winner: true },
  { id: "bl", tag: "全盘推翻 · 越来越慢", title: "彻底溃败区", desc: "每次归零重来又犹豫拖延，趁早止损", accent: VIBE_COLOR.coral, soft: VIBE_COLOR.coralSoft },
  { id: "br", tag: "出手很快 · 每次乱换", title: "盲目折腾区", desc: "高频换花样乱撞，纯耗体力没有积累", accent: VIBE_COLOR.cyan, soft: VIBE_COLOR.cyanSoft },
];

const MatrixScene: React.FC<{ shotId: number; focus: MatrixFocus }> = ({ shotId, focus }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[shotId];
  const popP = spring({ frame, fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D
      kicker="EP.02 · 2×2 结局自测矩阵"
      badge="REUSE × SPEED MODEL"
      accent="gold"
      subtitle={shot.say}
      subtitleHighlight={shot.highlight}
    >
      <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontSize: 54, fontWeight: 900 }}>
          对照一下，你现在在<span style={{ color: VIBE_COLOR.goldLight }}>哪一区？</span>
        </div>
        <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 16, color: VIBE_COLOR.textMuted }}>* 基于 Nature 2019 结论延伸的自测示意</div>
      </div>

      <div style={{ flex: 1, marginTop: 22, display: "flex", gap: 20 }}>
        {/* 纵轴：经验复用 */}
        <div style={{ width: 52, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "16px 0 54px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <ArrowUpRight size={22} color={VIBE_COLOR.gold} weight="bold" />
            <span style={{ fontSize: 17, fontWeight: 700, color: VIBE_COLOR.goldLight, writingMode: "vertical-rl", letterSpacing: "0.14em" }}>留住底子</span>
          </div>
          <div style={{ flex: 1, width: 2, margin: "10px 0", background: `linear-gradient(180deg, ${VIBE_COLOR.gold}, rgba(148,163,184,0.2))` }} />
          <span style={{ fontSize: 16, color: VIBE_COLOR.textMuted, writingMode: "vertical-rl", letterSpacing: "0.14em" }}>全盘推翻</span>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 20 }}>
            {MATRIX_CELLS.map((c) => {
              const active = focus === c.id;
              const dim = focus !== "all" && !active;
              return (
                <div
                  key={c.id}
                  style={{
                    borderRadius: 22,
                    padding: "26px 32px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: c.winner && active ? "linear-gradient(145deg, rgba(46,35,16,0.95), rgba(16,22,38,0.96))" : VIBE_COLOR.bgPanel,
                    border: active ? `2.5px solid ${c.accent}` : `1px solid ${VIBE_COLOR.border}`,
                    boxShadow: active ? `0 20px 50px rgba(0,0,0,0.55), 0 0 42px ${c.winner ? VIBE_COLOR.goldGlow : `${c.accent}55`}` : "0 12px 28px rgba(0,0,0,0.35)",
                    opacity: dim ? 0.36 : 1,
                    scale: `${active ? 1 + 0.03 * popP : 1}`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 14px", borderRadius: 999, background: c.soft, border: `1px solid ${c.accent}88`, fontFamily: VIBE_FONT.mono, fontSize: 16, fontWeight: 700, color: c.accent }}>
                      {c.id === "bl" && <Skull size={22} weight="duotone" />}
                      {c.id === "br" && <Compass size={22} weight="duotone" />}
                      {c.id === "tl" && <HourglassMedium size={22} weight="duotone" />}
                      {c.id === "tr" && <RocketLaunch size={22} weight="duotone" />}
                      <span>{c.tag}</span>
                    </div>
                    {c.winner && (
                      <span style={{ padding: "5px 14px", borderRadius: 999, background: VIBE_COLOR.gold, color: "#140C02", fontFamily: VIBE_FONT.mono, fontSize: 15, fontWeight: 900 }}>
                        ★ 目标象限
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 44, fontWeight: 900, color: c.winner && active ? VIBE_COLOR.goldLight : VIBE_COLOR.textPrimary }}>{c.title}</div>
                    <div style={{ fontSize: 22, color: active ? "#E2E8F0" : VIBE_COLOR.textSecondary, marginTop: 8 }}>{c.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ height: 42, marginTop: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px" }}>
            <span style={{ fontSize: 17, color: VIBE_COLOR.textMuted }}>间隔变长</span>
            <div style={{ flex: 1, height: 2, margin: "0 18px", background: `linear-gradient(90deg, rgba(148,163,184,0.2), ${VIBE_COLOR.cyan})` }} />
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 17, fontWeight: 700, color: VIBE_COLOR.cyan }}>迭代加速（间隔越来越短）</span>
              <ArrowRight size={20} color={VIBE_COLOR.cyan} weight="bold" />
            </div>
          </div>
        </div>
      </div>
    </Stage2D>
  );
};

export const Shot16MatrixIntro: React.FC = () => <MatrixScene shotId={16} focus="all" />;
export const Shot17MatrixBL: React.FC = () => <MatrixScene shotId={17} focus="bl" />;
export const Shot18MatrixBR: React.FC = () => <MatrixScene shotId={18} focus="br" />;
export const Shot19MatrixTL: React.FC = () => <MatrixScene shotId={19} focus="tl" />;
export const Shot20MatrixTR: React.FC = () => <MatrixScene shotId={20} focus="tr" />;

// ── 镜 21：全屏极简大字划掉「还能不能再熬一次」 ──
export const Shot21StopEnduring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[21];
  const lineP = interpolate(frame, [Math.round(0.75 * fps), Math.round(1.25 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 21 / 停止盲目硬熬" badge="WRONG QUESTION" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 22, color: VIBE_COLOR.coral, letterSpacing: "0.2em", marginBottom: 24 }}>STOP ASKING THIS</div>
        <div style={{ position: "relative", fontSize: 92, fontWeight: 900, color: "rgba(248,250,252,0.5)" }}>
          「我还能不能再熬一次？」
          <div style={{ position: "absolute", left: -24, top: "52%", width: `calc(${lineP * 100}% + 48px)`, height: 10, borderRadius: 5, background: VIBE_COLOR.coral, boxShadow: "0 0 24px rgba(251,113,133,0.65)" }} />
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 22：双仪表盘快闪自检（复用率 ↑ & 出手间隔 ↓） ──
export const Shot22SelfCheck: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[22];
  const g1 = spring({ frame: frame - Math.round(0.9 * fps), fps, config: VIBE_SPRING.snappy });
  const g2 = spring({ frame: frame - Math.round(2.1 * fps), fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 22 / 行动自检仪表" badge="DIAGNOSTIC CHECK" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
        {[
          { icon: <TrendUp size={56} weight="duotone" color="#34D399" />, tag: "METRIC 01", title: "经验复用率 ↑", sub: "上一次做对的部分，留住了多少？", p: g1, color: "#34D399" },
          { icon: <Timer size={56} weight="duotone" color={VIBE_COLOR.goldLight} />, tag: "METRIC 02", title: "出手间隔 ↓", sub: "下一次行动，有没有比上次更快？", p: g2, color: VIBE_COLOR.goldLight },
        ].map((item) => (
          <div
            key={item.tag}
            style={{
              height: 410,
              borderRadius: 28,
              padding: "46px 48px",
              background: VIBE_COLOR.bgPanel,
              border: `2px solid ${item.color}`,
              boxShadow: `0 0 42px ${item.color}33`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: Math.max(0.25, item.p),
              scale: `${0.92 + 0.08 * item.p}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 20, fontWeight: 800, color: item.color }}>{item.tag}</span>
              {item.icon}
            </div>
            <div style={{ fontSize: 66, fontWeight: 900, color: item.color }}>{item.title}</div>
            <div style={{ fontSize: 28, color: VIBE_COLOR.textPrimary, fontWeight: 600 }}>{item.sub}</div>
          </div>
        ))}
      </div>
    </Stage2D>
  );
};

// ── 镜 23：黑金全屏第一行金句落槌 ──
export const Shot23Quote1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 23 / 终极洞察" badge="THE SCIENCE OF FAILURE" accent="gold">
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: p, scale: `${0.92 + 0.08 * p}` }}>
        <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 20, letterSpacing: "0.24em", color: VIBE_COLOR.gold, marginBottom: 24 }}>
          SCIENCE OF SUCCESS · EP.02
        </div>
        <div style={{ fontSize: 82, fontWeight: 900, color: VIBE_COLOR.textPrimary, lineHeight: 1.25 }}>
          失败本身，从来不会教你任何东西
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 24：终极双行金句 + 阶梯冲破临界线定格（附学术来源与 AI 声明） ──
export const Shot24Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: VIBE_SPRING.smooth });
  const climbP = interpolate(frame, [6, Math.round(1.8 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 24 / 跨过临界点" badge="TIPPING POINT CROSSED" accent="gold">
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", position: "relative" }}>
        <div style={{ fontSize: 54, fontWeight: 800, color: VIBE_COLOR.textSecondary, opacity: 0.85 }}>
          失败本身，从来不会教你任何东西
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.28,
            color: VIBE_COLOR.goldLight,
            textShadow: `0 0 42px ${VIBE_COLOR.goldGlow}`,
            opacity: p,
            translate: `0px ${(1 - p) * 24}px`,
            maxWidth: 1480,
          }}
        >
          带着上一次的底子、更快地打出下一枪<br />你才跨过了成功的临界点
        </div>

        {/* 底部阶梯冲破临界线微动效 */}
        <svg viewBox="0 0 1100 130" width="1100" height="130" style={{ marginTop: 48 }}>
          <line x1="60" y1="68" x2="1040" y2="68" stroke="rgba(245,184,61,0.45)" strokeWidth="2" strokeDasharray="8 6" />
          <path
            d="M 100 112 L 260 112 L 260 94 L 460 94 L 460 76 L 680 76 L 680 42 L 960 20"
            fill="none"
            stroke={VIBE_COLOR.goldLight}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1100"
            strokeDashoffset={1100 * (1 - climbP)}
          />
          <circle cx="960" cy="20" r="12" fill={VIBE_COLOR.goldLight} opacity={climbP} />
        </svg>

        <div style={{ position: "absolute", bottom: -84, fontFamily: VIBE_FONT.mono, fontSize: 16, color: VIBE_COLOR.textMuted, letterSpacing: "0.06em" }}>
          SOURCE: Yin, Wang, Evans & Wang, Nature (2019) · 2×2 为延伸自测示意 · AI 辅助制作
        </div>
      </div>
    </Stage2D>
  );
};
