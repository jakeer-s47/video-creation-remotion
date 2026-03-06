import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENE_DURATIONS } from "./constants";
import { WA_Scene00_Intro } from "./scenes/WA_Scene00_Intro";
import { WA_Scene02_WhatsAppLanding } from "./scenes/WA_Scene02_WhatsAppLanding";
import { WA_Scene03_AddNumber } from "./scenes/WA_Scene03_AddNumber";
import { WA_Scene04_ConfigureSettings } from "./scenes/WA_Scene04_ConfigureSettings";
import { WA_Scene05_MessageTemplates } from "./scenes/WA_Scene05_MessageTemplates";
import { WA_Scene06_LivePreview } from "./scenes/WA_Scene06_LivePreview";
import { WA_Scene07_CTA } from "./scenes/WA_Scene07_CTA";

const scenes = [
  { component: WA_Scene00_Intro, duration: SCENE_DURATIONS.intro },
  { component: WA_Scene02_WhatsAppLanding, duration: SCENE_DURATIONS.whatsappLanding },
  { component: WA_Scene03_AddNumber, duration: SCENE_DURATIONS.addNumber },
  { component: WA_Scene04_ConfigureSettings, duration: SCENE_DURATIONS.configureSettings },
  { component: WA_Scene05_MessageTemplates, duration: SCENE_DURATIONS.messageTemplates },
  { component: WA_Scene06_LivePreview, duration: SCENE_DURATIONS.livePreview },
  { component: WA_Scene07_CTA, duration: SCENE_DURATIONS.cta },
];

export const ZingaroWhatsAppDemo: React.FC = () => {
  let offset = 0;

  return (
    <AbsoluteFill>
      {scenes.map(({ component: Component, duration }, i) => {
        const from = offset;
        offset += duration;
        return (
          <Sequence key={i} from={from} durationInFrames={duration}>
            <Component />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
