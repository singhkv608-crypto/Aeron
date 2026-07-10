"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden px-6 py-20 md:px-10 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[150px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <GlassCard className="px-8 py-16 text-center sm:px-14 sm:py-20 lg:px-20 lg:py-24">
          <span className="text-xs font-medium tracking-widest uppercase text-accent">
            Let&apos;s build
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Ready to build
            <br />
            <span className="text-accent">what&apos;s next</span>?
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-secondary">
            Let&apos;s create an AI-first business together.
          </p>

          <motion.a
            href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-10 inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-white px-10 text-sm font-semibold text-background transition-transform duration-300 hover:scale-[1.02]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Start Your Project</span>
            <div className="absolute inset-0 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
          </motion.a>
        </GlassCard>
      </motion.div>
    </section>
  );
}
