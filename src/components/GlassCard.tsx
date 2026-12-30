"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "a";
  href?: string;
  style?: CSSProperties;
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
  const cardRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);

  const setCardRef = useCallback((node: HTMLElement | null) => {
    cardRef.current = node;
  }, []);

  const handlePointerEnter = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!interactive || event.pointerType === "touch") return;
      const card = cardRef.current;
      if (!card) return;

      card.style.setProperty("--scale", "1.015");
      card.style.setProperty("--ty", "-6px");

      if (glowRef.current) {
        const rect = card.getBoundingClientRect();
        glowRef.current.style.transform = `translate3d(${rect.width / 2 - 250}px, ${rect.height / 2 - 250}px, 0)`;
        glowRef.current.style.opacity = "1";
      }

      if (specRef.current) {
        specRef.current.style.opacity = "0.5";
      }
    },
    [interactive],
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!interactive || event.pointerType === "touch") return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const px = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width),
      );
      const py = Math.min(
        1,
        Math.max(0, (event.clientY - rect.top) / rect.height),
      );

      card.style.setProperty("--rx", `${(py - 0.5) * -8}deg`);
      card.style.setProperty("--ry", `${(px - 0.5) * 8}deg`);

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${px * rect.width - 250}px, ${py * rect.height - 250}px, 0)`;
      }

      if (specRef.current) {
        specRef.current.style.transform = `translate3d(${(px - 0.5) * 30}px, ${(py - 0.5) * 30}px, 0)`;
      }
    },
    [interactive],
  );

  const handlePointerLeave = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!interactive || event.pointerType === "touch") return;
      const card = cardRef.current;
      if (card) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--scale", "1");
        card.style.setProperty("--ty", "0px");
      }

      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }

      if (specRef.current) {
        specRef.current.style.opacity = "0.15";
        specRef.current.style.transform = "translate3d(0, 0, 0)";
      }
    },
    [interactive],
  );

  const handlers = interactive
    ? {
        onPointerEnter: handlePointerEnter,
        onPointerMove: handlePointerMove,
        onPointerLeave: handlePointerLeave,
      }
    : {};

  const rootClassName = `glass-card relative overflow-hidden rounded-[24px] ${
    interactive ? "glass-interactive" : ""
  } ${className || ""}`;

  const rootStyle: CSSProperties = {
    transform:
      "perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(var(--scale, 1)) translateY(var(--ty, 0px))",
    ...style,
  };

  const content = (
    <>
      <div className="pointer-events-none absolute inset-0 rounded-[23px] border border-white/[0.04]" />

      <div
        className="pointer-events-none absolute inset-0 rounded-[23px]"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}
      />

      {interactive && (
        <div
          ref={glowRef}
          className="glass-desktop-only pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(90,140,165,0.08) 0%, transparent 60%)",
            transform: "translate3d(-250px, -250px, 0)",
            willChange: "transform, opacity",
          }}
        />
      )}

      <div
        ref={specRef}
        className="glass-desktop-only pointer-events-none absolute inset-0 opacity-[0.15] transition-[transform,opacity] duration-300 ease-out"
        style={{
          background:
            "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.025) 45%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.025) 55%, transparent 70%)",
          transform: "translate3d(0, 0, 0)",
          willChange: "transform, opacity",
        }}
      />

      <div
        className="glass-desktop-only pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: 'url("/glass-texture.png")',
          backgroundSize: "512px 512px",
        }}
      />

      <div className="relative z-10">{children}</div>
    </>
  );

  if (as === "a") {
    return (
      <a
        ref={setCardRef}
        href={href}
        className={rootClassName}
        style={rootStyle}
        {...handlers}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      ref={setCardRef}
      className={rootClassName}
      style={rootStyle}
      {...handlers}
    >
      {content}
    </div>
  );
}
