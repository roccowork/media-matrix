// 15 秒三合一连播样板（使用 @remotion/transitions 丝滑转场，遵循 remotion-dev/skills）
import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SampleTimeline } from "./SampleTimeline";
import { SampleHeatmap } from "./SampleHeatmap";
import { SampleMatrix2x2 } from "./SampleMatrix2x2";

export const SAMPLE_SHOT_FRAMES = 150; // 单镜 5 秒 @ 30fps
const TRANSITION_FRAMES = 15; // 0.5 秒淡化转场
export const SAMPLE_ALL_FRAMES = SAMPLE_SHOT_FRAMES * 3 - TRANSITION_FRAMES * 2; // 420 帧 = 14 秒

export const HotStreakStyleSample: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SAMPLE_SHOT_FRAMES} name="01-人生时间轴">
        <SampleTimeline />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SAMPLE_SHOT_FRAMES} name="02-2万科学家热力矩阵">
        <SampleHeatmap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SAMPLE_SHOT_FRAMES} name="03-2x2自测象限">
        <SampleMatrix2x2 />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
