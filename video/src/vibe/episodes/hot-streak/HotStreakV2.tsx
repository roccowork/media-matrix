// 《天才不是一种人，是一段时间》V2 整片合成（纯 Remotion 2D 深色仪器风 + 35 句百炼配音 + 精准卡点音效）
// 不含 BGM（用户发抖音时自由选配乐）
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ACT_MAP, HOT_STREAK_FPS, HOT_STREAK_V2_FRAMES, TRANSITION_FRAMES } from "./timelineData";
import { SFX_CUES, VOICE_CUES } from "./sfxData";
import { Act1Hook } from "./Act1Hook";
import { Act2Evidence } from "./Act2Evidence";
import { Act3Pivot } from "./Act3Pivot";
import { Act4ExploreExploit } from "./Act4ExploreExploit";
import { Act5Comparison } from "./Act5Comparison";
import { Act6Matrix2x2 } from "./Act6Matrix2x2";
import { Act7Outro } from "./Act7Outro";

export { HOT_STREAK_FPS, HOT_STREAK_V2_FRAMES };

export const HotStreakV2: React.FC = () => {
  const tr = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      {/* 7 幕 2D 仪器风画面，采用 0.5 秒丝滑淡化转场 */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act1.durationInFrames} name={ACT_MAP.act1.name}>
          <Act1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act2.durationInFrames} name={ACT_MAP.act2.name}>
          <Act2Evidence />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act3.durationInFrames} name={ACT_MAP.act3.name}>
          <Act3Pivot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act4.durationInFrames} name={ACT_MAP.act4.name}>
          <Act4ExploreExploit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act5.durationInFrames} name={ACT_MAP.act5.name}>
          <Act5Comparison />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act6.durationInFrames} name={ACT_MAP.act6.name}>
          <Act6Matrix2x2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={ACT_MAP.act7.durationInFrames} name={ACT_MAP.act7.name}>
          <Act7Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 35 句百炼复刻配音（按精确全片帧号挂载） */}
      {VOICE_CUES.map((v) => (
        <Sequence key={`voice-${v.i}`} from={v.globalStartFrame} name={`配音 #${v.i}`}>
          <Audio src={staticFile(v.src)} volume={1.0} />
        </Sequence>
      ))}

      {/* 精准动作卡点音效（按视觉关键动作帧挂载） */}
      {SFX_CUES.map((s, idx) => (
        <Sequence key={`sfx-${idx}`} from={s.frame} name={`音效: ${s.note}`}>
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
