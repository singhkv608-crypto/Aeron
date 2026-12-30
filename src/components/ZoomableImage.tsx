"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import ImageLightbox, { type ImageOrigin } from "./ImageLightbox";

interface ZoomableImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  hint?: string;
  ariaLabel: string;
}

export default function ZoomableImage({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1024px) 896px, 100vw",
  hint,
  ariaLabel,
}: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState<ImageOrigin | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch") return;

    const el = event.currentTarget;
    const rect =
      hostRef.current?.getBoundingClientRect() ?? el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
    el.style.setProperty("--tx", `${(px - 0.5) * 12}px`);
    el.style.setProperty("--ty", `${(py - 0.5) * 12}px`);
    el.style.setProperty("--scale", "1.02");
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
    el.style.setProperty("--scale", "1");
  };

  return (
    <>
      <div ref={hostRef} className="w-full">
        <button
          ref={buttonRef}
          type="button"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={() => {
            const rect = buttonRef.current?.getBoundingClientRect();
            if (rect) {
              setOrigin({
                top: rect.top,
                left: rect.left,
                width: rect.width,
                height: rect.height,
              });
            }
            setIsOpen(true);
          }}
          aria-label={ariaLabel}
          style={{
            transform:
              "perspective(900px) translate3d(var(--tx, 0px), var(--ty, 0px), 0) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(var(--scale, 1))",
          }}
          className="group relative block w-full cursor-zoom-in transition-transform duration-200 ease-out will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="h-auto w-full rounded-[16px]"
          />

          <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </span>
        </button>
      </div>

      {hint && (
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-secondary/70">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
          {hint}
        </span>
      )}

      <ImageLightbox
        open={isOpen}
        onClose={() => setIsOpen(false)}
        src={src}
        alt={alt}
        width={width}
        height={height}
        origin={origin}
      />
    </>
  );
}
