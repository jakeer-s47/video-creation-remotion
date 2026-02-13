import React from "react";
import { useCurrentFrame, useVideoConfig, spring, Img, staticFile } from "remotion";

export const ScreenshotFrame: React.FC<{
  src: string;
  delay?: number;
  width?: number;
}> = ({ src, delay = 0, width = 580 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 1.2 },
  });

  const scale = 0.85 + progress * 0.15;
  const opacity = progress;

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.12), 0 6px 20px rgba(0, 0, 0, 0.08)",
        width,
        background: "#FFFFFF",
        border: "1px solid #E8E8E8",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          display: "block",
        }}
      />
    </div>
  );
};
