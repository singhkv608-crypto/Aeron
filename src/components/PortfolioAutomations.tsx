"use client";

import { useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  type PanInfo,
  type Variants,
} from "framer-motion";
import GlassCard from "./GlassCard";
import ZoomableImage from "./ZoomableImage";

type AutomationImage = {
  image: string;
  width: number;
  height: number;
  alt: string;
};

type Automation = {
  number: string;
  title: string;
  description?: string;
  video?: {
    videoId: string;
    timestamp: string;
    startSeconds: number;
  };
  workflowImage?: AutomationImage;
  mechanics?: AutomationImage & { label: string };
};

const automations: Automation[] = [
  {
    number: "01",
    title: "AI Lead Qualification & Approval Engine (Live Walkthrough)",
    description:
      "Captures form leads, cleans contact data, and uses AI to qualify or reject against roofing rules. Qualified leads log to Google Sheets, wait for Telegram approval, and send an inspection invite or polite decline; unqualified leads get auto-declined.",
    video: {
      videoId: "K3qJ1VUwa5Q",
      timestamp: "00:55",
      startSeconds: 55,
    },
    mechanics: {
      label: "Behind the mechanics",
      image: "/portfolio/automation-01-behind-the-mechanics.png",
      width: 3226,
      height: 1216,
      alt: "Behind the mechanics: AI Lead Qualification & Booking Engine n8n workflow breakdown diagram showing form intake, AI agents, routing switches, Telegram approval, and booking or rejection email steps",
    },
  },
  {
    number: "02",
    title: "Automated LinkedIn Research & Publishing Pipeline",
    description:
      "Pulls a pending topic from Google Sheets on schedule, runs three parallel Tavily searches, drafts and polishes a post, routes Telegram approval (with a revision loop), and publishes to LinkedIn while updating the sheet.",
    workflowImage: {
      image: "/portfolio/automation-02-workflow.png",
      width: 1365,
      height: 677,
      alt: "n8n LinkedIn Content Creator workflow: schedule trigger, Google Sheets topic, three parallel Tavily searches, AI drafting agents, Telegram approval, and LinkedIn publishing",
    },
    mechanics: {
      label: "Behind the mechanics",
      image: "/portfolio/automation-02-behind-the-mechanics.png",
      width: 2842,
      height: 1408,
      alt: "Behind the mechanics: LinkedIn Content Creator Workflow Breakdown diagram showing the schedule trigger, Google Sheets topic row, three parallel Tavily article searches, merge node, editor and review agents, Telegram review, text classifier, revision agent, LinkedIn publishing, and sheet update steps",
    },
  },
  {
    number: "03",
    title: "Mailing and Event Creating Agent (Telegram)",
    description:
      "Takes natural-language requests in Telegram, verifies contact emails in Google Sheets, books Google Calendar events, sends a single confirmation email with duplicate guardrails, and replies back naturally in Telegram.",
    workflowImage: {
      image: "/portfolio/automation-03-workflow.png",
      width: 1365,
      height: 629,
      alt: "n8n Mailing and Event Creating Agent workflow: Telegram trigger connected to an AI Agent with Google Gemini, simple memory, Gmail send mail and mark-as-read tools, Google Sheets contact database, Google Calendar event creation, and a Telegram reply tool",
    },
    mechanics: {
      label: "Behind the mechanics",
      image: "/portfolio/automation-03-behind-the-mechanics.png",
      width: 2916,
      height: 1344,
      alt: "Behind the mechanics: Mailing and Event Creating Agent (Telegram Agent) workflow breakdown diagram explaining the Telegram trigger, Google Gemini chat model, simple memory, contact lookup, calendar event scheduling, email invite sending, and Telegram confirmation reply",
    },
  },
  {
    number: "04",
    title: "Automated Gmail Support & RAG Knowledge-Base",
    description:
      "Polls incoming Gmail threads every minute, retrieves grounded FAQ and policy context from a Pinecone Assistant endpoint, polishes the reply into plain-text B2B copy, and dispatches the response automatically without hallucinations.",
    workflowImage: {
      image: "/portfolio/automation-04-workflow.png",
      width: 1210,
      height: 405,
      alt: "n8n Automated Gmail Support workflow: Gmail trigger, Get a message, AI Agent1 with OpenRouter chat model and Pinecone tool, AI Agent with Google Gemini and send mail tool, then Send a message Gmail node",
    },
    mechanics: {
      label: "Behind the mechanics",
      image: "/portfolio/automation-04-behind-the-mechanics.png",
      width: 3440,
      height: 1152,
      alt: "Behind the mechanics: Automated Gmail Support & Pinecone RAG Agent n8n workflow breakdown diagram showing Gmail trigger, message fetch, AI Agent1 RAG retrieval with OpenRouter and Pinecone tool, AI Agent B2B copywriter with Google Gemini and send mail tool, and Send a message Gmail step",
    },
  },
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
  }),
  center: { x: 0 },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
  }),
};

function AutomationCard({ item }: { item: Automation }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (isPlaying || event.pointerType === "touch") return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
    el.style.setProperty("--tx", `${(px - 0.5) * 12}px`);
    el.style.setProperty("--ty", `${(py - 0.5) * 12}px`);
    el.style.setProperty("--scale", "1.02");
  };

  const handleVideoPointerLeave = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
    el.style.setProperty("--scale", "1");
  };

  return (
    <GlassCard interactive={false} className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col items-center gap-8">
        <div className="flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4">
          <span className="text-xs font-medium tracking-widest uppercase text-accent">
            Automation {item.number}
          </span>

          <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            {item.title}
          </h2>
        </div>

        {!item.video && item.description && (
          <div className="flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4">
            <p className="max-w-3xl text-base leading-relaxed text-secondary">
              {item.description}
            </p>
          </div>
        )}

        {item.video && (
          <div
            onPointerMove={handleVideoPointerMove}
            onPointerLeave={handleVideoPointerLeave}
            style={{
              transform: isPlaying
                ? "none"
                : "perspective(900px) translate3d(var(--tx, 0px), var(--ty, 0px), 0) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(var(--scale, 1))",
            }}
            className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-[16px] bg-black transition-transform duration-200 ease-out will-change-transform"
          >
            {isPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.video.videoId}?start=${item.video.startSeconds}&autoplay=1&rel=0`}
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
                aria-label={`Play walkthrough from ${item.video.timestamp}: ${item.title}`}
                className="group relative block h-full w-full cursor-pointer"
              >
                <Image
                  src={`https://i.ytimg.com/vi/${item.video.videoId}/maxresdefault.jpg`}
                  alt={`${item.title} video thumbnail`}
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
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
                  {item.video.timestamp}
                </span>
              </button>
            )}
          </div>
        )}

        {item.workflowImage && (
          <div className="w-full max-w-4xl">
            <ZoomableImage
              src={item.workflowImage.image}
              alt={item.workflowImage.alt}
              width={item.workflowImage.width}
              height={item.workflowImage.height}
              ariaLabel={`Expand ${item.title} workflow diagram`}
            />
          </div>
        )}

        {item.video && (
          <div className="flex w-full max-w-4xl flex-col items-center px-2 pb-2 text-center sm:px-4">
            {item.description && (
              <p className="max-w-3xl text-base leading-relaxed text-secondary">
                {item.description}
              </p>
            )}

            {item.video && (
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
                  Play from {item.video.timestamp}
                </button>
              ) : (
                <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/[0.12] px-6 text-sm font-semibold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                  Playing from {item.video.timestamp}
                </span>
              )}
            </div>
            )}
          </div>
        )}

        {item.mechanics && (
          <div className="flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4">
            <span className="text-sm font-semibold tracking-wide text-accent">
              {item.mechanics.label}
            </span>

            <div className="mt-5 w-full">
              <ZoomableImage
                src={item.mechanics.image}
                alt={item.mechanics.alt}
                width={item.mechanics.width}
                height={item.mechanics.height}
                ariaLabel={`${item.mechanics.label} — expand full-size workflow diagram`}
                hint="Click image to expand"
              />
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export default function PortfolioAutomations() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= automations.length || nextIndex === index) {
      return;
    }
    setDirection(nextIndex > index ? 1 : -1);
    setIndex(nextIndex);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const power = info.offset.x + info.velocity.x * 0.2;
    if (power < -80) goTo(index + 1);
    else if (power > 80) goTo(index - 1);
  };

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

        <div
          className="relative overflow-hidden rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          role="region"
          aria-roledescription="carousel"
          aria-label="Aeron automations"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(index - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(index + 1);
            }
          }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={automations[index].number}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
              style={{ willChange: "transform" }}
              role="group"
              aria-roledescription="slide"
              aria-label={`Automation ${automations[index].number} of ${String(automations.length).padStart(2, "0")}`}
            >
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                dragMomentum={false}
                dragSnapToOrigin
                onDragEnd={handleDragEnd}
                className="w-full cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <AutomationCard item={automations[index]} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous automation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-white transition-all duration-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white/[0.03]"
          >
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
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-2.5">
            {automations.map((item, i) => (
              <button
                key={item.number}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to Automation ${item.number}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-accent"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}

            <span className="ml-2 text-xs font-medium tracking-widest text-secondary">
              {automations[index].number} /{" "}
              {String(automations.length).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === automations.length - 1}
            aria-label="Next automation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-white transition-all duration-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white/[0.03]"
          >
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
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
