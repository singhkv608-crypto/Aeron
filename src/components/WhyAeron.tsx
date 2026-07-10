"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

const principles = [
  {
    title: "Custom over templates.",
    description:
      "Every solution is designed from the ground up for your specific business, industry, and goals. No off-the-shelf compromises.",
  },
  {
    title: "Quality over speed.",
    description:
      "We move fast, but never at the expense of quality. Every component is engineered to perform, endure, and impress.",
  },
  {
    title: "Systems over shortcuts.",
    description:
      "We build robust systems that scale, not quick fixes that break. Thoughtful architecture means sustainable growth.",
  },
  {
    title: "Business understanding before AI.",
    description:
      "We learn your business deeply before applying technology. The best AI solutions are built on a foundation of strategic clarity.",
  },
];

export default function WhyAeron() {
  return (
    <section id="why" className="relative px-6 py-20 md:px-10 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-secondary">
            Why Aeron
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Built different.
            <br />
            <span className="text-accent">On purpose</span>.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {principles.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard className="h-full p-8 sm:p-10 lg:p-12">
                <span className="text-xs font-medium tracking-widest text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 leading-relaxed text-secondary">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
