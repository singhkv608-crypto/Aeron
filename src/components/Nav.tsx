"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useTilt } from "@/hooks/useTilt";

const sectionLinks = [
  { label: "Philosophy", hash: "#philosophy" },
  { label: "Services", hash: "#services" },
  { label: "Why Aeron", hash: "#why" },
];

export default function Nav() {
  const tilt = useTilt();
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-40 mx-auto mt-6 w-full max-w-4xl px-4 sm:px-6"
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
        <Link href="/" className="-ml-1 shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>

        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {sectionLinks.map((link) => (
            <Link
              key={link.hash}
              href={isHome ? link.hash : `/${link.hash}`}
              className="text-sm font-medium text-secondary transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/portfolio"
            className={`text-sm font-medium transition-colors duration-300 hover:text-white ${
              pathname === "/portfolio" ? "text-white" : "text-secondary"
            }`}
          >
            Portfolio
          </Link>
        </div>

        <a
          href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-background transition-all duration-300 hover:scale-[1.02]"
        >
          Get in Touch
        </a>
      </motion.nav>
    </motion.header>
  );
}
