import React from "react";
import { Composition } from "remotion";
import { DinobotVideo } from "./Video";
import { ZingaroVideo } from "./ZingaroVideo";
import { ZingaroWhatsAppDemo } from "./whatsapp-demo";
import { TOTAL_DURATION } from "./whatsapp-demo/constants";
import { loadSatoshiFonts } from "./lib/fonts";

loadSatoshiFonts();

// Helper: total frames = sum of durations - 6 transitions * 15
const totalFrames = (d: number[]) => d.reduce((a, b) => a + b, 0) - 6 * 15;

// Gaurav (male) - Professional and Calm Indian English
// Audio durations: 4.49, 4.62, 6.22, ~10s wizard, 8.18, 5.28, 2.64
const GAURAV_DURATIONS = [150, 150, 210, 370, 265, 168, 90];
const GAURAV_FRAMES = totalFrames(GAURAV_DURATIONS); // 1313 = 43.8s

// Vanishree (female) - Energetic Indian English
// Audio durations: 9.46, 6.35, 7.71, ~12s wizard, 7.71, 5.67, 3.16
const VANISHREE_DURATIONS = [300, 210, 250, 400, 250, 180, 105];
const VANISHREE_FRAMES = totalFrames(VANISHREE_DURATIONS); // 1605 = 53.5s

// Aami (female) - Clear, Engaging and Vibrant
// Audio durations: 5.25, 5.43, 6.35, ~10.5s wizard, 8.07, 5.20, 2.59
const AAMI_DURATIONS = [170, 175, 210, 380, 255, 168, 84];
const AAMI_FRAMES = totalFrames(AAMI_DURATIONS); // 1352 = 45.1s

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DinobotLaunchVideo"
        component={DinobotVideo}
        durationInFrames={GAURAV_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          audioDir: "audio",
          sceneDurations: GAURAV_DURATIONS,
        }}
      />
      <Composition
        id="DinobotLaunchVideo-Vanishree"
        component={DinobotVideo}
        durationInFrames={VANISHREE_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          audioDir: "audio-vanishree",
          sceneDurations: VANISHREE_DURATIONS,
        }}
      />
      <Composition
        id="DinobotLaunchVideo-Aami"
        component={DinobotVideo}
        durationInFrames={AAMI_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          audioDir: "audio-aami",
          sceneDurations: AAMI_DURATIONS,
        }}
      />
      {/* Zingaro AI Brochure Video - 16 scenes */}
      <Composition
        id="ZingaroVideo"
        component={ZingaroVideo}
        durationInFrames={4374}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Zingaro WhatsApp Demo Video */}
      <Composition
        id="ZingaroWhatsAppDemo"
        component={ZingaroWhatsAppDemo}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
