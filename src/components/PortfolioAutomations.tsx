"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import ImageLightbox, { type ImageOrigin } from "./ImageLightbox";

type Mechanics = {
  label: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

type Automation = {
  number: string;
  title: string;
  description: string;
  videoId: string;
  timestamp: string;
  startSeconds: number;
  mechanics?: Mechanics;
};

const automations: Automation[] = [
  {
    number: "01",
    title: "AI Lead Qualification & Approval Engine (Live Walkthrough)",
    description:
      "Captures form leads, cleans contact data, and uses AI to qualify or reject against roofing rules. Qualified leads log to Google Sheets, wait for Telegram approval, and send an inspection invite or polite decline; unqualified leads get auto-declined.",
    videoId: "K3qJ1VUwa5Q",
    timestamp: "00:55",
    startSeconds: 55,
    mechanics: {
      label: "Behind the mechanics",
      image: "/portfolio/automation-01-behind-the-mechanics.png",
      width: 3226,
      height: 1216,
      alt: "Behind the mechanics: AI Lead Qualification & Booking Engine n8n workflow breakdown diagram showing form intake, AI agents, routing switches, Telegram approval, and booking or rejection email steps",
    },
  },
];

function AutomationCard({
  item,
  index,
}: {
  item: Automation;
  index: number;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageOrigin, setImageOrigin] = useState<ImageOrigin | null>(null);
  const imageButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <GlassCard
        interactive={false}
        className="p-4 sm:p-6 lg:p-8"
      >
        <div className="flex flex-col items-center gap-8">
          <div className="flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4">
            <span className="text-xs font-medium tracking-widest uppercase text-accent">
              Automation {item.number}
            </span>

            <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {item.title}
            </h2>
          </div>

          <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-[16px] border border-white/[0.06] bg-black">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.videoId}?start=${item.startSeconds}&autoplay=1&rel=0`}
                title={item.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play walkthrough from ${item.timestamp}: ${item.title}`}
                className="group relative block h-full w-full cursor-pointer"
              >
                <Image
                  src={`https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`}
                  alt={`${item.title} video thumbnail`}
                  fill
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20 transition-colors duration-300 group-hover:from-black/60" />

                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-background shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.14-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </span>

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {item.timestamp}
                </span>
              </button>
            )}
          </div>

          <div className="flex w-full max-w-4xl flex-col items-center px-2 pb-2 text-center sm:px-4">
            <p className="max-w-3xl text-base leading-relaxed text-secondary">
              {item.description}
            </p>

            <div className="mt-8 flex justify-center">
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-background transition-transform duration-300 hover:scale-[1.02]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.14-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                  </svg>
                  Play from {item.timestamp}
                </button>
              ) : (
                <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/[0.12] px-6 text-sm font-semibold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                  Playing from {item.timestamp}
                </span>
              )}
            </div>
          </div>

          {item.mechanics && (
            <div className="flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4">
              <span className="text-sm font-semibold tracking-wide text-accent">
                {item.mechanics.label}
              </span>

              <button
                ref={imageButtonRef}
                type="button"
                onClick={() => {
                  const rect = imageButtonRef.current?.getBoundingClientRect();
                  if (rect) {
                    setImageOrigin({
                      top: rect.top,
                      left: rect.left,
                      width: rect.width,
                      height: rect.height,
                    });
                  }
                  setIsLightboxOpen(true);
                }}
                aria-label={`${item.mechanics.label} — expand full-size workflow diagram`}
                className="group relative mt-5 block w-full cursor-zoom-in overflow-hidden rounded-[16px] border border-white/[0.08] bg-black/40 transition-colors duration-300 hover:border-white/[0.2]"
              >
                <Image
                  src={item.mechanics.image}
                  alt={item.mechanics.alt}
                  width={item.mechanics.width}
                  height={item.mechanics.height}
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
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
                Click image to expand
              </span>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>

    {item.mechanics && (
      <ImageLightbox
        open={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        src={item.mechanics.image}
        alt={item.mechanics.alt}
        width={item.mechanics.width}
        height={item.mechanics.height}
        origin={imageOrigin}
      />
    )}
    </>
  );
}

export default function PortfolioAutomations() {
  return (
    <section
      id="automations"
      aria-label="Live Walkthroughs"
      className="relative z-10 px-6 pb-20 pt-4 md:px-10 lg:px-12 lg:pb-28 lg:pt-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-secondary">
            Live Walkthroughs
          </span>
        </motion.div>

        <div className="flex flex-col gap-8 sm:gap-10">
          {automations.map((item, index) => (
            <AutomationCard key={item.videoId} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
