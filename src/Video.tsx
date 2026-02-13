import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";

import { Scene01_Opener } from "./scenes/Scene01_Opener";
import { Scene02_Problem } from "./scenes/Scene02_Problem";
import { Scene03_Intro } from "./scenes/Scene03_Intro";
import { Scene04_SetupWizard } from "./scenes/Scene04_SetupWizard";
import { Scene05_Features } from "./scenes/Scene05_Features";
import { Scene06_Social } from "./scenes/Scene06_Social";
import { Scene07_CTA } from "./scenes/Scene07_CTA";

const TRANSITION_FRAMES = 15;
const timing = springTiming({
  config: { damping: 200 },
  durationInFrames: TRANSITION_FRAMES,
});

const AUDIO_CLIPS = ["scene1", "scene2", "scene3", "scene4a", "scene4b", "scene4c", "scene4d", "scene5", "scene6", "scene7"];

// Compute scene start frames from durations (accounting for 15-frame transition overlaps)
function computeAudioFrames(durations: number[]): number[] {
  const starts: number[] = [0];
  for (let i = 1; i < durations.length; i++) {
    starts.push(starts[i - 1] + durations[i - 1] - TRANSITION_FRAMES);
  }
  // Map 7 scene starts to 10 audio clip starts (scene 4 has 4 sub-steps)
  const stepOffset = 75; // STEP_DURATION(70) + STEP_GAP(5)
  return [
    starts[0] + 8,           // scene1
    starts[1] + 8,           // scene2
    starts[2] + 8,           // scene3
    starts[3] + 8,           // scene4a
    starts[3] + stepOffset + 8,     // scene4b
    starts[3] + stepOffset * 2 + 8, // scene4c
    starts[3] + stepOffset * 3 + 8, // scene4d
    starts[4] + 8,           // scene5
    starts[5] + 8,           // scene6
    starts[6] + 5,           // scene7 (shorter offset for last scene)
  ];
}

export type VideoProps = {
  audioDir: string;
  sceneDurations: number[];
};

export const DinobotVideo: React.FC<VideoProps> = ({ audioDir, sceneDurations }) => {
  const [s1, s2, s3, s4, s5, s6, s7] = sceneDurations;
  const audioFrames = computeAudioFrames(sceneDurations);

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* Background music at low volume */}
      <Audio src={staticFile("bg-music.mp3")} volume={0.2} />

      {/* Individual audio clips at exact frame positions for perfect sync */}
      {AUDIO_CLIPS.map((clip, i) => (
        <Sequence key={clip} from={audioFrames[i]}>
          <Audio src={staticFile(`${audioDir}/${clip}.mp3`)} volume={1} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s1}>
          <Scene01_Opener />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={s2}>
          <Scene02_Problem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={s3}>
          <Scene03_Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={s4}>
          <Scene04_SetupWizard />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={s5}>
          <Scene05_Features />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={s6}>
          <Scene06_Social />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={s7}>
          <Scene07_CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
