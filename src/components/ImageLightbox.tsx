"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export interface ImageOrigin {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  width: number;
  height: number;
  origin?: ImageOrigin | null;
}

export default function ImageLightbox({
  open,
  onClose,
  src,
  alt,
  width,
  height,
  origin,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const aspect = width / height;
  const targetWidth = Math.min(
    viewportWidth * 0.9,
    viewportHeight * 0.82 * aspect,
  );
  const targetHeight = targetWidth / aspect;

  const hasOrigin = !!origin && origin.width > 0;
  const fromScale = hasOrigin ? origin.width / targetWidth : 0.78;
  const fromX = hasOrigin
    ? origin.left + origin.width / 2 - viewportWidth / 2
    : 0;
  const fromY = hasOrigin
    ? origin.top + origin.height / 2 - viewportHeight / 2
    : 0;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 lg:p-12"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded workflow diagram"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={onClose}
        >
          <div
            className="absolute inset-0 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 flex items-center justify-center will-change-transform"
            style={{
              width: targetWidth,
              height: targetHeight,
              transformOrigin: "center",
              willChange: "transform, opacity",
            }}
            onClick={(e) => e.stopPropagation()}
            initial={{
              x: fromX,
              y: fromY,
              scale: fromScale,
              opacity: 0.35,
            }}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            exit={{
              x: fromX,
              y: fromY,
              scale: fromScale,
              opacity: 0,
            }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="90vw"
              quality={80}
              className="h-full w-full rounded-[18px] border border-white/[0.1] bg-black/40 object-contain shadow-[0_30px_120px_rgba(0,0,0,0.75)] sm:rounded-[24px]"
            />
          </motion.div>

          <motion.button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close expanded diagram"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-black/50 text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/15 sm:right-6 sm:top-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
