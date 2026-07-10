"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";

const TOTAL_FRAMES = 240;

function pad(n: number) {
  return String(n).padStart(3, "0");
}

export default function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const loadedRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 30,
  });
  const rawIndex = useTransform(smooth, [0, 1], [0, TOTAL_FRAMES - 1]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const dx = (cw - iw * scale) / 2;
    const dy = (ch - ih * scale) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, iw * scale, ih * scale);
  }, []);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${pad(i)}.jpg`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const check = setInterval(() => {
      if (imagesRef.current[0]?.complete && imagesRef.current[0]?.naturalWidth > 0) {
        loadedRef.current = true;
        clearInterval(check);
        const canvas = canvasRef.current;
        if (canvas && canvas.width > 0) drawFrame(0);
      }
    }, 50);

    return () => clearInterval(check);
  }, [drawFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const scale = window.innerWidth < 768 || isTouch ? 0.5 : 1;
      canvas.width = Math.floor(window.innerWidth * scale);
      canvas.height = Math.floor(window.innerHeight * scale);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (loadedRef.current) drawFrame(frameRef.current);
    };

    resize();
    window.addEventListener("resize", resize);

    const unsubscribe = rawIndex.on("change", (v) => {
      const idx = Math.min(Math.max(Math.round(v), 0), TOTAL_FRAMES - 1);
      if (idx !== frameRef.current) {
        frameRef.current = idx;
        requestAnimationFrame(() => drawFrame(idx));
      }
    });

    return () => {
      window.removeEventListener("resize", resize);
      unsubscribe();
    };
  }, [rawIndex, drawFrame]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: 1 }}
      />

      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, color-mix(in srgb, #090909 88%, transparent), color-mix(in srgb, #090909 65%, transparent) 50%, color-mix(in srgb, #090909 92%, transparent))" }} />
    </div>
  );
}
