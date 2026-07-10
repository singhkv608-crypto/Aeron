"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

const cards = [
  {
    number: "01",
    title: "Business First",
    description:
      "We understand your business before writing a single line of code.",
  },
  {
    number: "02",
    title: "Precision Built",
    description: "Every project is custom engineered, tested and refined.",
  },
  {
    number: "03",
    title: "Long-Term Partner",
    description: "Built for years, not trends.",
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative px-6 py-20 md:px-10 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-secondary">
            Trusted Philosophy
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            How we approach every
            <br />
            <span className="text-accent">engagement</span>.
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard className="p-8">
                <span className="text-5xl font-bold text-white/[0.06]">
                  {card.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-secondary">
                  {card.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
