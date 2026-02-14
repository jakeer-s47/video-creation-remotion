import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";

import { Scene01_Opener } from "./scenes/Scene01_Opener";
import { Scene02_Problem } from "./scenes/Scene02_Problem";
import { Scene03_Intro } from "./scenes/Scene03_Intro";
import { Scene04_AgentWizard } from "./scenes/Scene04_AgentWizard";
import { Scene05_Features } from "./scenes/Scene05_Features";
import { Scene06_Social } from "./scenes/Scene06_Social";
import { Scene07_Enterprise } from "./scenes/Scene07_Enterprise";
import { Scene08_CTA } from "./scenes/Scene08_CTA";

const TRANSITION_FRAMES = 15;
const timing = springTiming({
  config: { damping: 200 },
  durationInFrames: TRANSITION_FRAMES,
});

// Scene durations (frames at 30fps) — frames only, no audio for now
// Scene 1: Opener (5s) = 150 frames
// Scene 2: Problem (5s) = 150 frames
// Scene 3: Intro (5s) = 150 frames
// Scene 4: Agent Wizard (5 steps × 75 + 75 extra) = 450 frames (~15s)
// Scene 5: Features (8s) = 240 frames (12 features need more time)
// Scene 6: Social (5s) = 150 frames
// Scene 7: Enterprise (4s) = 120 frames
// Scene 8: CTA (3s) = 90 frames
const SCENE_DURATIONS = [150, 150, 150, 450, 240, 150, 120, 90];

export const ZingaroVideo: React.FC = () => {
  const [s1, s2, s3, s4, s5, s6, s7, s8] = SCENE_DURATIONS;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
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
          <Scene04_AgentWizard />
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
          <Scene07_Enterprise />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={s8}>
          <Scene08_CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
