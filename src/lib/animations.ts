import { interpolate, spring } from "remotion";

export const fadeIn = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const fadeOut = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const slideUp = (frame: number, start: number, duration: number, distance = 80) =>
  interpolate(frame, [start, start + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const slideUpSpring = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, mass: 0.8 } });

export const scaleBounce = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 1.2, stiffness: 80 },
  });

export const countUp = (frame: number, start: number, end: number, target: number) =>
  Math.round(
    interpolate(frame, [start, end], [0, target], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

export const staggerDelay = (index: number, delayPerItem = 4) => index * delayPerItem;
