"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { useTilt } from "@/hooks/useTilt";

export default function Footer() {
  const tilt = useTilt();

  return (
    <motion.footer
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-40 mx-auto mb-8 mt-20 w-full max-w-4xl px-4 sm:px-6"
    >
      <motion.nav
        ref={tilt.ref as any}
        onMouseMove={tilt.handleMouseMove}
        onMouseEnter={tilt.handleEnter}
        onMouseLeave={tilt.handleLeave}
        className="flex items-center justify-between rounded-full border border-white/[0.08] px-8 py-5 sm:py-6"
        style={{
          ...tilt.style,
          background: "rgba(18,20,24,0.06)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        <Link href="/" className="shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>

        <div className="flex items-center gap-3 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          <a
            href="https://mail.google.com/mail/u/0/#inbox?compose=new&to=aeron.digital.ai@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-white/20"
            aria-label="Email"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
          <a
            href="https://www.instagram.com/aeron.digital.ai/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-white/20"
            aria-label="Instagram"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
        </div>

        <span className="hidden shrink-0 text-[10px] font-medium tracking-widest text-secondary/50 sm:inline">
          MADE BY Aeron.ai
        </span>
      </motion.nav>
      <p className="mt-6 text-center text-xs text-secondary/60">
        &copy; {new Date().getFullYear()} Aeron.ai. All rights reserved.
      </p>
    </motion.footer>
  );
}
