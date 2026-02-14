import React from "react";
import { Composition } from "remotion";
import { ZingaroVideo } from "./ZingaroVideo";
import { loadSatoshiFonts } from "./lib/fonts";

loadSatoshiFonts();

// Zingaro Agent Creation Video
// 8 scenes with 7 transitions (7 × 15 = 105 frame overlap)
// Scene durations: 150 + 150 + 150 + 450 + 180 + 150 + 120 + 90 = 1440
// Total: 1440 - 105 = 1335 frames = 44.5s
const ZINGARO_DURATIONS = [150, 150, 150, 450, 240, 150, 120, 90];
const ZINGARO_FRAMES = ZINGARO_DURATIONS.reduce((a, b) => a + b, 0) - 7 * 15;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ZingaroAgentVideo"
        component={ZingaroVideo}
        durationInFrames={ZINGARO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
