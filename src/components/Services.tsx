"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

const services = [
  {
    number: "01",
    title: "AI Websites",
    description: "Modern digital experiences that elevate your business.",
  },
  {
    number: "02",
    title: "AI Automation",
    description: "Remove repetitive work and streamline operations.",
  },
  {
    number: "03",
    title: "AI Transformation",
    description: "Helping businesses become AI-first.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative px-6 py-20 md:px-10 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-secondary">
            Services
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            What we
            <br />
            <span className="text-accent">build</span>.
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard
                as="a"
                href="#cta"
                className="flex flex-col gap-4 px-8 py-8 sm:flex-row sm:items-start sm:gap-10 sm:px-10 sm:py-10 lg:gap-16 lg:px-12 lg:py-12"
              >
                <span className="shrink-0 text-6xl font-bold leading-none tracking-tight text-accent sm:text-7xl lg:text-8xl">
                  {service.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-secondary">
                    {service.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
