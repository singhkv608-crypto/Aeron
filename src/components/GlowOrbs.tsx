"use client";

import { useEffect, useRef } from "react";

export default function GlowOrbs({ className = "" }: { className?: string }) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    const handle = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      bgRef.current.style.setProperty("--mx", `${x}px`);
      bgRef.current.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div
      ref={bgRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ transform: "translate(var(--mx, 0), var(--my, 0))" }}
    >
      <div
        className="absolute top-1/4 left-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(90,140,165,0.05) 0%, rgba(90,140,165,0.02) 42%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-1/3 left-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(90,140,165,0.08) 0%, rgba(90,140,165,0.03) 42%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 h-[530px] w-[530px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(90,140,165,0.04) 0%, rgba(90,140,165,0.015) 42%, transparent 72%)",
        }}
      />
    </div>
  );
}
