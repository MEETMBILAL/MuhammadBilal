"use client";
import { MotionConfig } from "motion/react";
// Every motion animation respects the visitor's prefers-reduced-motion setting.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
