"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [pos, setPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const handle = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    >
      <div
        className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
        style={{
          left: pos.x,
          top: pos.y,
          background: "rgba(18,20,24,0.12)",
          backdropFilter: "blur(8px) saturate(160%)",
          WebkitBackdropFilter: "blur(8px) saturate(160%)",
          transition: "left 0.08s ease-out, top 0.08s ease-out",
        }}
      />
    </div>
  );
}
