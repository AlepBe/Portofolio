"use client";

import React from "react";
import { motion } from "framer-motion";
import { developmentApproachContent } from "@/data/portfolio";
import {
  AnimatedLine,
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function DevelopmentApproach() {
  return (
    <section
      id="approach"
      className="relative bg-[#0D1728] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT — Editorial Statement & Authentic Built Proof */}
          <div className="lg:col-span-5">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>{developmentApproachContent.sectionIndex}</span>
              </div>
            </FadeInUp>

            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.2vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                {developmentApproachContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {developmentApproachContent.headingLine2}
              </MaskLineReveal>
            </h2>

            <FadeInUp delay={0.14}>
              <blockquote className="mt-6 max-w-[46ch] border-l-2 border-[#2463EB] pl-5 text-[16px] lg:text-[17px] leading-[1.75] text-[#DCEBFF]">
                &ldquo;{developmentApproachContent.description}&rdquo;
              </blockquote>
            </FadeInUp>

            <div className="mt-7 grid grid-cols-2 gap-3.5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-xl border border-[rgba(164,192,230,0.14)] bg-[#071A2D]"
              >
                <div className="aspect-[1024/558] w-full">
                  <img
                    src="/images/tellintern/landing-desktop.jpg"
                    alt="TELLINTERN desktop landing interface"
                    width={1024}
                    height={558}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-xl border border-[rgba(164,192,230,0.14)] bg-[#08172B]"
              >
                <div className="aspect-[1024/558] w-full">
                  <img
                    src="/images/sigap/overview-dashboard.jpg"
                    alt="SIGAP UMKM financial overview dashboard"
                    width={1024}
                    height={558}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT — Tight Animated 3-Step Sequential Ledger */}
          <div className="lg:col-span-7">
            <AnimatedLine className="h-px w-full bg-[rgba(164,192,230,0.2)]" />
            <div className="divide-y divide-[rgba(164,192,230,0.14)]">
              {developmentApproachContent.principles.map((principle, idx) => (
                <motion.div
                  key={principle.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 lg:py-7"
                >
                  <div className="sm:col-span-3 flex sm:flex-col items-baseline sm:items-start justify-between">
                    <span className="font-display tabular-nums text-[38px] lg:text-[46px] font-extrabold leading-none tracking-[-0.045em] text-[#78B7FF] transition-transform duration-200 group-hover:translate-x-1">
                      {principle.number}
                    </span>
                    <span className="sm:mt-2 font-mono text-[10.5px] tracking-[0.16em] text-[#738198]">
                      {principle.tag}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-[23px] lg:text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-[#F4F7FC] transition-transform duration-200 group-hover:translate-x-1">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-[15.5px] leading-[1.72] text-[#A4B0C2]">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            <AnimatedLine
              delay={0.2}
              className="h-px w-full bg-[rgba(164,192,230,0.16)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
