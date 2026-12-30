"use client";

import { useCallback } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

function isCoarsePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

export function useTilt() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(0, { stiffness: 250, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 250, damping: 22 });
  const scale = useSpring(1, { stiffness: 300, damping: 25 });
  const translateY = useSpring(0, { stiffness: 300, damping: 25 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isCoarsePointer()) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set(x);
      mouseY.set(y);
      rotateX.set((y - 0.5) * -6);
      rotateY.set((x - 0.5) * 6);
    },
    [mouseX, mouseY, rotateX, rotateY],
  );

  const handleEnter = useCallback(() => {
    if (isCoarsePointer()) return;
    scale.set(1.015);
    translateY.set(-4);
  }, [scale, translateY]);

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    translateY.set(0);
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY, rotateX, rotateY, scale, translateY]);

  const transform = useTransform(
    [rotateX, rotateY, scale, translateY],
    ([rx, ry, s, t]) =>
      `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s}) translateY(${t}px)`,
  );

  return {
    style: { transform },
    handleMouseMove,
    handleEnter,
    handleLeave,
  };
}
