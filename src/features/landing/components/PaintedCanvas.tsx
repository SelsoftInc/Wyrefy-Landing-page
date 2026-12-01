"use client";

import React from "react";

export type SceneKey =
  | "hero"
  | "resolve"
  | "learn"
  | "escalate"
  | "smarter"
  | "voice"
  | "overnight"
  | "platform"
  | "pricing"
  | "story"
  | "cta"
  | "nav";

const SCENE_GRADIENTS: Record<SceneKey, string> = {
  hero:
    "radial-gradient(circle at 20% 15%, rgba(147, 197, 253, 0.35), transparent 55%), radial-gradient(circle at 85% 85%, rgba(191, 219, 254, 0.45), transparent 55%), linear-gradient(135deg, #ffffff 0%, #eff6ff 52%, #dbeafe 100%)",
  resolve:
    "radial-gradient(circle at 25% 20%, rgba(191, 219, 254, 0.42), transparent 55%), linear-gradient(145deg, #ffffff 0%, #f0f6ff 55%, #dbeafe 100%)",
  learn:
    "radial-gradient(circle at 75% 20%, rgba(147, 197, 253, 0.32), transparent 55%), linear-gradient(155deg, #ffffff 0%, #eef5ff 55%, #dbeafe 100%)",
  escalate:
    "radial-gradient(circle at 50% 85%, rgba(191, 219, 254, 0.48), transparent 60%), linear-gradient(135deg, #ffffff 0%, #f3f8ff 50%, #dbeafe 100%)",
  smarter:
    "radial-gradient(circle at 18% 22%, rgba(147, 197, 253, 0.35), transparent 55%), linear-gradient(140deg, #ffffff 0%, #eff6ff 52%, #dbeafe 100%)",
  voice:
    "radial-gradient(circle at 80% 25%, rgba(191, 219, 254, 0.45), transparent 55%), linear-gradient(150deg, #ffffff 0%, #f1f6ff 50%, #dbeafe 100%)",
  overnight:
    "radial-gradient(circle at 30% 80%, rgba(147, 197, 253, 0.34), transparent 58%), linear-gradient(135deg, #ffffff 0%, #eff6ff 52%, #dbeafe 100%)",
  platform:
    "radial-gradient(circle at 82% 18%, rgba(147, 197, 253, 0.35), transparent 55%), radial-gradient(circle at 18% 85%, rgba(219, 234, 254, 0.5), transparent 55%), linear-gradient(135deg, #ffffff 0%, #eff6ff 50%, #dbeafe 100%)",
  pricing:
    "radial-gradient(circle at 85% 50%, rgba(147, 197, 253, 0.38), transparent 60%), linear-gradient(120deg, #ffffff 0%, #f2f7ff 55%, #dbeafe 100%)",
  story:
    "radial-gradient(circle at 22% 18%, rgba(191, 219, 254, 0.45), transparent 55%), linear-gradient(145deg, #ffffff 0%, #eff6ff 52%, #dbeafe 100%)",
  cta:
    "radial-gradient(circle at 75% 20%, rgba(147, 197, 253, 0.36), transparent 55%), radial-gradient(circle at 20% 85%, rgba(219, 234, 254, 0.48), transparent 55%), linear-gradient(135deg, #ffffff 0%, #eff6ff 50%, #dbeafe 100%)",
  nav:
    "radial-gradient(circle at 75% 25%, rgba(147, 197, 253, 0.35), transparent 60%), linear-gradient(145deg, #ffffff 0%, #eff6ff 55%, #dbeafe 100%)",
};

export function PaintedCanvas({
  scene,
  className = "",
}: {
  scene: SceneKey;
  className?: string;
  seedOffset?: number;
}) {
  const background = SCENE_GRADIENTS[scene] ?? SCENE_GRADIENTS.hero;

  return (
    <div
      aria-hidden="true"
      className={`w-full h-full ${className}`}
      style={{ background }}
    />
  );
}
