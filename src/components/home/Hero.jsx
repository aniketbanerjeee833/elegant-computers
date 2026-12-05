"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Wrench } from "lucide-react";
import Container from "../common/Container";
import WhatsAppButton from "../common/WhatsAppButton";
import { EASE } from "../common/Reveal";

const LINES = [
  { text: "Technology.", accent: false },
  { text: "Performance.", accent: false },
  { text: "Reliability.", accent: true },
];

const CHIPS = [
  { label: "Custom Rigs Built To Order", className: "top-6 -left-4 sm:-left-8", delay: 1.2 },
  { label: "Same-Day Fault Diagnosis", className: "top-1/3 -right-3 sm:-right-6", delay: 1.45 },
  { label: "CCTV + DVR/NVR Setup", className: "bottom-10 left-4", delay: 1.7 },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-blueprint-grid" aria-hidden="true" />
      <div className="spotlight absolute inset-0" aria-hidden="true" />

      <Container className="relative z-10 w-full pb-24 pt-32 sm:pt-36">
        {/* grid-cols-1 + min-w-0 stop long words from stretching the grid
            wider than the screen and pushing the image off the right edge */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <motion.div style={{ opacity: fade }} className="min-w-0 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              className="flex items-start gap-3 font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-electric sm:items-center sm:tracking-wider2"
            >
              <span className="relative mt-1.5 flex h-2 w-2 shrink-0 sm:mt-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              <span>Madhyamgram · Kolkata — Technology Solutions Partner</span>
            </motion.p>

            <h1 className="mt-6 font-display text-[8vw] font-extrabold leading-[1.05] tracking-tightest text-white sm:text-5xl lg:text-5xl xl:text-6xl">
              {LINES.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${line.accent ? "text-outline" : ""}`}
                    initial={{ y: "112%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, delay: 0.35 + i * 0.15, ease: EASE }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
              className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slate-300 sm:text-sm sm:tracking-wider2"
              data-testid="hero-subheading"
            >
              Everything Your Digital World Needs.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
              data-testid="hero-description"
            >
              From laptops and desktops to gaming PCs, computer repairs and CCTV installation, Elegant Computers
              brings complete technology solutions under one roof.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.12, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/products"
                data-testid="hero-cta-products"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent-gradient px-8 py-4 text-sm font-bold text-obsidian shadow-glow transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-glow-sm"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                data-testid="hero-cta-services"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-electric/10"
              >
                <Wrench className="h-4 w-4 text-electric" />
                Explore Services
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="mt-10 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-slate-300 sm:tracking-wider2"
            >
              Laptops — Desktops — Gaming Rigs — Repairs — CCTV
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
            className="relative min-w-0 lg:col-span-5"
            data-testid="hero-visual"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-card">
              <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
                <Image
                  src="/images/hero/hero-rig.jpg"
                  alt="Custom gaming PC build with electric blue lighting at Elegant Computers, Madhyamgram"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 left-4 right-4 font-mono text-[9px] uppercase leading-snug tracking-[0.12em] text-white/50 sm:tracking-wider2">
                Representative image — actual shop photographs coming soon
              </p>
            </div>

            {CHIPS.map((chip) => (
              <motion.span
                key={chip.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: chip.delay, ease: EASE }}
                style={{ animationDelay: `${chip.delay}s` }}
                className={`absolute ${chip.className} hidden items-center gap-2 rounded-full border border-electric/30 bg-obsidian/85 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-electric shadow-glow-sm backdrop-blur sm:flex animate-float`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                {chip.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </Container>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-electric"
          />
        </div>
      </motion.div>
    </section>
  );
}

export { WhatsAppButton };