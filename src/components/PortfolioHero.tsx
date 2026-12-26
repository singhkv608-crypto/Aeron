"use client";

import { motion } from "framer-motion";
import GlowOrbs from "./GlowOrbs";

export default function PortfolioHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-16 pb-16 md:px-10 lg:px-12">
      <GlowOrbs />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-8 inline-block rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-secondary">
            Portfolio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Production <span className="text-accent">n8n Workflows</span>
          <br />
          &amp; <span className="text-accent">AI Agents</span> for Agencies
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-secondary sm:text-xl"
        >
          Aeron Automation builds custom workflows and async AI systems—lead
          qualifiers, human-in-the-loop approvals, RAG email responders, and
          content pipelines—with clean error handling and recorded walkthrough
          handoffs.
        </motion.p>
      </div>
    </section>
  );
}
