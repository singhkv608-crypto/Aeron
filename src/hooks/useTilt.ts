"use client";

import { useCallback, useRef } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

export function useTilt() {
  const isTouch =
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse)").matches
      : false;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(0, { stiffness: 250, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 250, damping: 22 });
  const scale = useSpring(1, { stiffness: 300, damping: 25 });
  const translateY = useSpring(0, { stiffness: 300, damping: 25 });

  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set(x);
      mouseY.set(y);
      rotateX.set((y - 0.5) * -6);
      rotateY.set((x - 0.5) * 6);
    },
    [isTouch],
  );

  const handleEnter = useCallback(() => {
    if (isTouch) return;
    scale.set(1.015);
    translateY.set(-4);
  }, [isTouch]);

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    translateY.set(0);
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, []);

  const transform = useTransform(
    [rotateX, rotateY, scale, translateY],
    ([rx, ry, s, t]) =>
      `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s}) translateY(${t}px)`,
  );

  return { ref, style: { transform }, handleMouseMove, handleEnter, handleLeave };
}
