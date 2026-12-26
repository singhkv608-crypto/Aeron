"use client";

import { useRef, useCallback, useId } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "a";
  href?: string;
  style?: React.CSSProperties;
  interactive?: boolean;
}

export default function GlassCard({
  children,
  className,
  as = "div",
  href,
  style,
  interactive = true,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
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
  const glowOpacity = useSpring(0, { stiffness: 200, damping: 20 });
  const specOpacity = useSpring(0.15, { stiffness: 200, damping: 20 });
  const borderAlpha = useSpring(0.08, { stiffness: 200, damping: 20 });
  const bgOpacity = useSpring(0.06, { stiffness: 200, damping: 20 });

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
      rotateX.set((y - 0.5) * -8);
      rotateY.set((x - 0.5) * 8);
    },
    [isTouch],
  );

  const handleEnter = useCallback(() => {
    if (isTouch) {
      scale.set(1.015);
      bgOpacity.set(0.12);
      return;
    }
    scale.set(1.015);
    translateY.set(-6);
    glowOpacity.set(1);
    specOpacity.set(0.5);
    borderAlpha.set(0.16);
    bgOpacity.set(0.12);
  }, [isTouch]);

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    translateY.set(0);
    glowOpacity.set(0);
    specOpacity.set(0.15);
    borderAlpha.set(0.08);
    bgOpacity.set(0.06);
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, []);

  const transform = useTransform(
    [rotateX, rotateY, scale, translateY],
    ([rx, ry, s, y]) =>
      `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s}) translateY(${y}px)`,
  );

  const glowX = useTransform(mouseX, (x) => `${x * 100}%`);
  const glowY = useTransform(mouseY, (y) => `${y * 100}%`);

  const specX = useTransform(mouseX, (x) => `${(x - 0.5) * 30}px`);
  const specY = useTransform(mouseY, (y) => `${(y - 0.5) * 30}px`);

  const borderColor = useTransform(
    borderAlpha,
    (o) => `rgba(255,255,255,${o})`,
  );

  const background = useTransform(
    bgOpacity,
    (o) => `rgba(18,20,24,${o})`,
  );

  const Comp = as === "a" ? motion.a : motion.div;

  return (
    <Comp
      ref={ref as any}
      href={href}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseEnter={interactive ? handleEnter : undefined}
      onMouseLeave={interactive ? handleLeave : undefined}
      className={`relative overflow-hidden rounded-[24px] will-change-transform ${className || ""}`}
      style={{
        transform,
        background,
        backdropFilter: isTouch ? "blur(12px) saturate(160%)" : "blur(24px) saturate(160%)",
        WebkitBackdropFilter: isTouch ? "blur(12px) saturate(160%)" : "blur(24px) saturate(160%)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderColor,
        ...style,
      }}
      whileHover={
        interactive
          ? {
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(90,140,165,0.06)",
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
            }
          : undefined
      }
    >
      <div className="pointer-events-none absolute inset-0 rounded-[23px] border border-white/[0.04]" />

      <div
        className="pointer-events-none absolute inset-0 rounded-[23px]"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}
      />

      {interactive && !isTouch && (
        <motion.div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: glowX,
            top: glowY,
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(90,140,165,0.08) 0%, transparent 60%)",
            opacity: glowOpacity,
            willChange: "transform, opacity",
          }}
        />
      )}

      {interactive && !isTouch && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.025) 45%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.025) 55%, transparent 70%)",
            x: specX,
            y: specY,
            opacity: specOpacity,
            willChange: "transform, opacity",
          }}
        />
      )}

      {interactive && !isTouch && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            opacity: 0.035,
            mixBlendMode: "overlay",
          }}
          aria-hidden="true"
        >
          <defs>
            <filter id={`wavy-${uid}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008 0.03"
                numOctaves="2"
                result="noise"
              />
              <feColorMatrix
                type="saturate"
                values="0"
                in="noise"
                result="grayNoise"
              />
              <feBlend in="SourceGraphic" in2="grayNoise" mode="screen" />
            </filter>
            <pattern
              id={`ribs-${uid}`}
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(12)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="4"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#ribs-${uid})`} />
          <rect
            width="100%"
            height="100%"
            fill="rgba(255,255,255,0.02)"
            filter={`url(#wavy-${uid})`}
          />
        </svg>
      )}

      <div className="relative z-10">{children}</div>
    </Comp>
  );
}
