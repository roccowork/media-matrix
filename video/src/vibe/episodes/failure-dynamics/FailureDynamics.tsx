// 《成功的科学 · 第 2 集：为什么有人连败十次突然翻盘，有人却败了一辈子？》
// 24 镜快切（平均 ~4.3 秒换一次全屏构图）+ 24 句阿里云百炼复刻配音 + 45 处精准动作卡点音效（无 BGM）
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EP2_FPS, EP2_SHOTS, EP2_TOTAL_FRAMES } from "./timelineData";
import { EP2_SFX_CUES } from "./sfxData";
import {
  Shot01MythBreak,
  Shot02DualRace,
  Shot03Dataset,
  Shot04EqualFailures,
  Shot05Question,
  Shot06Try2Diverge,
  Shot07TippingPoint,
  Shot08TwoErrors,
} from "./ScenesPart1";
import {
  Shot09ResetAll,
  Shot10TuitionLoop,
  Shot11KeepAndSwap,
  Shot12IntervalIntro,
  Shot13StretchFail,
  Shot14CompressWin,
  Shot15Efficiency,
} from "./ScenesPart2";
import {
  Shot16MatrixIntro,
  Shot17MatrixBL,
  Shot18MatrixBR,
  Shot19MatrixTL,
  Shot20MatrixTR,
  Shot21StopEnduring,
  Shot22SelfCheck,
  Shot23Quote1,
  Shot24Finale,
} from "./ScenesPart3";

export { EP2_FPS, EP2_TOTAL_FRAMES };

const SCENE_COMPONENTS: Record<number, React.FC> = {
  1: Shot01MythBreak,
  2: Shot02DualRace,
  3: Shot03Dataset,
  4: Shot04EqualFailures,
  5: Shot05Question,
  6: Shot06Try2Diverge,
  7: Shot07TippingPoint,
  8: Shot08TwoErrors,
  9: Shot09ResetAll,
  10: Shot10TuitionLoop,
  11: Shot11KeepAndSwap,
  12: Shot12IntervalIntro,
  13: Shot13StretchFail,
  14: Shot14CompressWin,
  15: Shot15Efficiency,
  16: Shot16MatrixIntro,
  17: Shot17MatrixBL,
  18: Shot18MatrixBR,
  19: Shot19MatrixTL,
  20: Shot20MatrixTR,
  21: Shot21StopEnduring,
  22: Shot22SelfCheck,
  23: Shot23Quote1,
  24: Shot24Finale,
};

export const FailureDynamicsEP2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      {/* 24 镜快切画面 */}
      {EP2_SHOTS.map((shot) => {
        const Comp = SCENE_COMPONENTS[shot.i];
        return (
          <Sequence key={`shot-${shot.i}`} from={shot.startFrame} durationInFrames={shot.durationInFrames} name={`镜${String(shot.i).padStart(2, "0")}`}>
            <Comp />
          </Sequence>
        );
      })}

      {/* 24 句阿里云百炼复刻配音 */}
      {EP2_SHOTS.map((shot) => (
        <Sequence key={`voice-${shot.i}`} from={shot.globalVoiceStartFrame} name={`配音 #${shot.i}`}>
          <Audio src={staticFile(shot.src)} volume={1.0} />
        </Sequence>
      ))}

      {/* 45 处精准动作卡点音效 */}
      {EP2_SFX_CUES.map((s, idx) => (
        <Sequence key={`sfx-${idx}`} from={s.frame} name={`音效: ${s.note}`}>
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
