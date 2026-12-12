// 第 2 集《失败的临界点》快切镜头 09–15（模块归零、死循环、精密换件、秒表、暗红拉伸、亮金连击、效率对比）
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle, XCircle, Timer, Lightning, Trash } from "@phosphor-icons/react";
import { Stage2D } from "../../Stage2D";
import { VIBE_COLOR, VIBE_EASE, VIBE_FONT, VIBE_SPRING } from "../../theme";
import { EP2_SHOT_MAP } from "./timelineData";

// ── 镜 09：4 块积木已有 2 块亮绿，却被全部砸碎归零 ──
export const Shot09ResetAll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[9];
  const wipeP = interpolate(frame, [Math.round(1.5 * fps), Math.round(2.1 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 09 / 致命错误 01" badge="FULL RESET · 归零陷阱" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 10, fontSize: 54, fontWeight: 900 }}>
        错误一：一失败就<span style={{ color: VIBE_COLOR.coral }}>全盘砸碎重来</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 28, position: "relative" }}>
        {[
          { name: "核心方法", ok: true },
          { name: "用户定位", ok: true },
          { name: "执行细节", ok: false },
          { name: "呈现节奏", ok: false },
        ].map((m, idx) => (
          <div
            key={m.name}
            style={{
              width: 340,
              height: 280,
              borderRadius: 22,
              padding: "30px 28px",
              background: VIBE_COLOR.bgPanel,
              border: `2px solid ${wipeP > 0.3 ? VIBE_COLOR.coral : m.ok ? "#34D399" : VIBE_COLOR.coral}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: 1 - wipeP * 0.65,
              translate: `0px ${wipeP * (60 + idx * 24)}px`,
              rotate: `${wipeP * (idx % 2 === 0 ? -9 : 11)}deg`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 16, color: VIBE_COLOR.textMuted }}>MODULE 0{idx + 1}</span>
              {m.ok ? <CheckCircle size={32} weight="fill" color="#34D399" /> : <XCircle size={32} weight="fill" color={VIBE_COLOR.coral} />}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: VIBE_COLOR.textPrimary }}>{m.name}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: m.ok ? "#34D399" : VIBE_COLOR.coral }}>
              {m.ok ? "✓ 本来已经做对" : "✕ 需要修正"}
            </div>
          </div>
        ))}

        {wipeP > 0.45 && (
          <div
            style={{
              position: "absolute",
              padding: "22px 48px",
              borderRadius: 20,
              background: "rgba(24, 6, 12, 0.94)",
              border: `2.5px solid ${VIBE_COLOR.coral}`,
              boxShadow: "0 0 50px rgba(251,113,133,0.45)",
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: VIBE_COLOR.coral,
              fontSize: 44,
              fontWeight: 900,
            }}
          >
            <Trash size={46} weight="duotone" />
            全部清零 · RESET TO 0%
          </div>
        )}
      </div>
    </Stage2D>
  );
};

// ── 镜 10：原地踏步环形表（30% → 0% → 25% → 0%） ──
export const Shot10TuitionLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[10];

  const t = frame / fps;
  const cycle = t < 1.3 ? interpolate(t, [0, 1.0, 1.25], [0, 30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(t, [1.3, 2.3, 2.55], [0, 25, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const r = 165;
  const circ = 2 * Math.PI * r;

  return (
    <Stage2D kicker="EP.02 · 10 / 无效努力死循环" badge="STUCK AT DAY ONE" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 96 }}>
        <div style={{ position: "relative", width: 400, height: 400, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="400" height="400" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r={r} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="22" />
            <circle
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke={VIBE_COLOR.coral}
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - cycle / 100)}
              transform="rotate(-90 200 200)"
            />
          </svg>
          <div style={{ position: "absolute", textAlign: "center" }}>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 88, fontWeight: 900, color: VIBE_COLOR.coral, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(cycle)}%
            </div>
            <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, color: VIBE_COLOR.textMuted }}>RESET LOOP</div>
          </div>
        </div>

        <div style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 20, color: VIBE_COLOR.coral, letterSpacing: "0.14em" }}>ZERO ACCUMULATION</div>
          <div style={{ fontSize: 64, fontWeight: 900, marginTop: 12, lineHeight: 1.2 }}>
            每次都在交<br />
            <span style={{ color: VIBE_COLOR.coral }}>第一回的学费</span>
          </div>
          <div style={{ marginTop: 24, fontFamily: VIBE_FONT.mono, fontSize: 26, color: VIBE_COLOR.textSecondary }}>
            30% → 0% → 25% → 0% → 放弃
          </div>
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 11：精密换件特写（留住 3 块亮金，只换 1 块红块，总分飙升 85%） ──
export const Shot11KeepAndSwap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[11];

  const swapP = spring({ frame: frame - Math.round(1.9 * fps), fps, config: VIBE_SPRING.snappy });
  const score = Math.round(55 + 30 * swapP);

  return (
    <Stage2D kicker="EP.02 · 11 / 赢家核心策略" badge="INCREMENTAL REFINEMENT" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontSize: 58, fontWeight: 900 }}>
          跨过临界线的动作：<span style={{ color: VIBE_COLOR.goldLight }}>留对的，换错的</span>
        </div>
        <div style={{ padding: "10px 26px", borderRadius: 14, background: VIBE_COLOR.goldSoft, border: `1.5px solid ${VIBE_COLOR.gold}`, fontFamily: VIBE_FONT.mono, fontSize: 38, fontWeight: 900, color: VIBE_COLOR.goldLight }}>
          SCORE {score}%
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
        {[
          { name: "核心方法", keep: true },
          { name: "用户定位", keep: true },
          { name: "结构骨架", keep: true },
          { name: swapP > 0.5 ? "精准修正 ✓" : "薄弱短板 ✕", keep: false },
        ].map((m, idx) => {
          const isSwapped = !m.keep && swapP > 0.5;
          return (
            <div
              key={idx}
              style={{
                width: 340,
                height: 300,
                borderRadius: 22,
                padding: "30px 28px",
                background: m.keep || isSwapped ? "linear-gradient(155deg, rgba(46,35,16,0.92), rgba(13,20,36,0.96))" : VIBE_COLOR.bgPanel,
                border: `2px solid ${m.keep ? VIBE_COLOR.gold : isSwapped ? "#34D399" : VIBE_COLOR.coral}`,
                boxShadow: m.keep ? `0 0 28px rgba(245,184,61,0.22)` : isSwapped ? "0 0 36px rgba(52,211,153,0.35)" : undefined,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                translate: !m.keep ? `0px ${(1 - Math.abs(swapP - 0.5) * 2) * -36}px` : "0px 0px",
              }}
            >
              <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 16, fontWeight: 700, color: m.keep ? VIBE_COLOR.gold : isSwapped ? "#34D399" : VIBE_COLOR.coral }}>
                {m.keep ? "LOCKED · 保留底子" : isSwapped ? "UPGRADED · 已替换" : "SWAP · 仅换此处"}
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: VIBE_COLOR.textPrimary }}>{m.name}</div>
              <div style={{ height: 8, borderRadius: 4, background: m.keep ? VIBE_COLOR.gold : isSwapped ? "#34D399" : VIBE_COLOR.coral }} />
            </div>
          );
        })}
      </div>
    </Stage2D>
  );
};

// ── 镜 12：高精度倒计时秒表切入（第二个更隐蔽的信号：间隔时间） ──
export const Shot12IntervalIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[12];
  const p = spring({ frame, fps, config: VIBE_SPRING.snappy });
  const angle = (frame / fps) * 140;

  return (
    <Stage2D kicker="EP.02 · 12 / 隐蔽胜负信号" badge="SIGNAL 02 · INTER-EVENT TIME" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 80, opacity: p, scale: `${0.9 + 0.1 * p}` }}>
        <div style={{ width: 320, height: 320, borderRadius: "50%", background: VIBE_COLOR.bgPanel, border: `3px solid ${VIBE_COLOR.cyan}`, boxShadow: `0 0 60px ${VIBE_COLOR.cyanGlow}`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Timer size={120} weight="duotone" color={VIBE_COLOR.cyan} />
          <div style={{ position: "absolute", width: 4, height: 110, background: VIBE_COLOR.goldLight, top: 50, transformOrigin: "50% 110px", rotate: `${angle}deg`, borderRadius: 2 }} />
        </div>
        <div>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 22, color: VIBE_COLOR.cyan, letterSpacing: "0.18em" }}>HIDDEN PREDICTOR #02</div>
          <div style={{ fontSize: 92, fontWeight: 900, marginTop: 10, color: VIBE_COLOR.textPrimary }}>
            失败的<span style={{ color: VIBE_COLOR.goldLight }}>间隔时间</span>
          </div>
          <div style={{ fontSize: 30, color: VIBE_COLOR.textSecondary, marginTop: 14 }}>两次出手之间，你隔了多久？</div>
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 13：暗红拉伸条（越败越犹豫，间隔越拖越长） ──
export const Shot13StretchFail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[13];

  const bars = [
    { label: "第 1 → 2 次", time: "1 个月", w: 22, delay: 0.35 },
    { label: "第 2 → 3 次", time: "4 个月", w: 52, delay: 1.3 },
    { label: "第 3 → 4 次", time: "1 年+", w: 94, delay: 2.3 },
  ];

  return (
    <Stage2D kicker="EP.02 · 13 / 出局者轨迹" badge="INTERVAL EXPANDING" accent="cyan" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 10, fontSize: 54, fontWeight: 900 }}>
        最终出局的人：间隔<span style={{ color: VIBE_COLOR.coral }}>越拖越长</span>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36 }}>
        {bars.map((b) => {
          const p = interpolate(frame, [Math.round(b.delay * fps), Math.round((b.delay + 0.7) * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });
          return (
            <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div style={{ width: 220, fontFamily: VIBE_FONT.mono, fontSize: 26, fontWeight: 700, color: VIBE_COLOR.textSecondary }}>{b.label}</div>
              <div style={{ flex: 1, height: 74, borderRadius: 16, background: "rgba(30,41,59,0.45)", padding: 8, position: "relative" }}>
                <div
                  style={{
                    width: `${b.w * p}%`,
                    height: "100%",
                    borderRadius: 12,
                    background: `linear-gradient(90deg, rgba(251,113,133,0.45), ${VIBE_COLOR.coral})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 24,
                    fontSize: 30,
                    fontWeight: 900,
                    color: "#FFF1F2",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  {b.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Stage2D>
  );
};

// ── 镜 14：亮金压缩连击条（30天 → 18天 → 9天 → 4天 加速撞击靶心） ──
export const Shot14CompressWin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[14];

  const hits = [
    { label: "30 天", w: 420, delay: 0.4 },
    { label: "18 天", w: 280, delay: 1.0 },
    { label: "9 天", w: 180, delay: 1.5 },
    { label: "4 天", w: 120, delay: 1.9 },
  ];
  const boomP = spring({ frame: frame - Math.round(2.3 * fps), fps, config: VIBE_SPRING.snappy });

  return (
    <Stage2D kicker="EP.02 · 14 / 翻盘者轨迹" badge="INTERVAL SHRINKING ⚡" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ marginTop: 10, fontSize: 54, fontWeight: 900 }}>
        最终翻盘的人：出手间隔<span style={{ color: VIBE_COLOR.goldLight }}>一次比一次短</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
        {hits.map((h, idx) => {
          const p = spring({ frame: frame - Math.round(h.delay * fps), fps, config: VIBE_SPRING.snappy });
          return (
            <div
              key={h.label}
              style={{
                width: h.w,
                height: 120,
                borderRadius: 18,
                background: `linear-gradient(135deg, rgba(217,138,22,${0.35 + idx * 0.18}), rgba(245,184,61,${0.6 + idx * 0.12}))`,
                border: `2px solid ${VIBE_COLOR.goldLight}`,
                boxShadow: `0 0 ${16 + idx * 10}px ${VIBE_COLOR.goldGlow}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: p,
                scale: `${0.75 + 0.25 * p}`,
              }}
            >
              <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 34, fontWeight: 900, color: "#140C02" }}>{h.label}</span>
              <span style={{ fontFamily: VIBE_FONT.mono, fontSize: 14, fontWeight: 700, color: "#3A2204" }}>TRY #{idx + 1}</span>
            </div>
          );
        })}

        {/* 金色撞击靶心 */}
        <div
          style={{
            width: 240,
            height: 150,
            borderRadius: 24,
            background: `linear-gradient(135deg, ${VIBE_COLOR.goldLight}, ${VIBE_COLOR.gold})`,
            boxShadow: `0 0 60px ${VIBE_COLOR.goldGlow}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: boomP,
            scale: `${0.7 + 0.3 * boomP}`,
          }}
        >
          <Lightning size={48} weight="fill" color="#140C02" />
          <span style={{ fontSize: 36, fontWeight: 900, color: "#140C02" }}>破局成功</span>
        </div>
      </div>
    </Stage2D>
  );
};

// ── 镜 15：左右效率对比（从零 100% vs 复用 70% 底子只花 30% 耗时） ──
export const Shot15Efficiency: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shot = EP2_SHOT_MAP[15];
  const p = interpolate(frame, [4, Math.round(1.4 * fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: VIBE_EASE.out });

  return (
    <Stage2D kicker="EP.02 · 15 / 提速底层逻辑" badge="REUSE 70% · REBUILD 30%" accent="gold" subtitle={shot.say} subtitleHighlight={shot.highlight}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center" }}>
        <div style={{ height: 420, borderRadius: 26, padding: 44, background: VIBE_COLOR.bgPanel, border: `1.5px solid ${VIBE_COLOR.border}`, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, color: VIBE_COLOR.textMuted }}>START FROM SCRATCH</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: VIBE_COLOR.textSecondary }}>从零推倒造轮子</div>
          <div style={{ height: 54, borderRadius: 12, background: "rgba(30,41,59,0.6)", overflow: "hidden" }}>
            <div style={{ width: `${100 * p}%`, height: "100%", background: VIBE_COLOR.coral, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: VIBE_FONT.mono, fontSize: 24, fontWeight: 900, color: "#FFF" }}>
              100% 耗时重做
            </div>
          </div>
        </div>

        <div style={{ height: 420, borderRadius: 26, padding: 44, background: "linear-gradient(145deg, rgba(46,35,16,0.92), rgba(13,20,36,0.95))", border: `2px solid ${VIBE_COLOR.gold}`, boxShadow: `0 0 42px ${VIBE_COLOR.goldGlow}`, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontFamily: VIBE_FONT.mono, fontSize: 18, color: VIBE_COLOR.gold }}>INCREMENTAL ITERATION</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: VIBE_COLOR.goldLight }}>留住 70% 有效底子</div>
          <div style={{ height: 54, borderRadius: 12, background: "rgba(30,41,59,0.6)", display: "flex", overflow: "hidden" }}>
            <div style={{ width: `${70 * p}%`, height: "100%", background: "rgba(245,184,61,0.28)", borderRight: `2px dashed ${VIBE_COLOR.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: VIBE_FONT.mono, fontSize: 20, fontWeight: 800, color: VIBE_COLOR.goldLight }}>
              70% 直接复用
            </div>
            <div style={{ width: `${30 * p}%`, height: "100%", background: VIBE_COLOR.gold, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: VIBE_FONT.mono, fontSize: 20, fontWeight: 900, color: "#140C02" }}>
              30% 耗时
            </div>
          </div>
        </div>
      </div>
    </Stage2D>
  );
};
