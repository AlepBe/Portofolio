"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { aboutContent, personalIdentity } from "@/data/portfolio";
import Statistics from "./Statistics";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MagneticHover,
  MaskLineReveal,
  StaggerGroup,
  StaggerItem,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function AboutMe() {
  return (
    <section id="about" className="relative bg-[#080D18] py-16 lg:py-22">
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN — Clean Balanced Studio Portrait */}
          <FadeInUp className="lg:col-span-5">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#738198]">
              <span className="text-[#78B7FF]">{aboutContent.sectionIndex}</span>
              <span>EST. {personalIdentity.educationStartYear}</span>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[rgba(164,192,230,0.16)] bg-gradient-to-b from-[#101D30] via-[#0D1728] to-[#0A111F] pt-6 px-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-3 font-mono text-[11px] text-[#78B7FF]/40"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-3 font-mono text-[11px] text-[#78B7FF]/40"
              >
                +
              </span>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(36,99,235,0.26)_0%,rgba(16,29,48,0.08)_52%,rgba(8,13,24,0)_75%)] blur-2xl"
              />

              <div className="relative z-10 flex h-[390px] sm:h-[440px] lg:h-[480px] w-full items-start justify-center overflow-hidden">
                <img
                  src={personalIdentity.portraitPath}
                  alt="Portrait of Alif Salsabil Salam"
                  width={576}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="w-[86%] max-w-[380px] h-auto object-contain object-top drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A111F] to-transparent z-20"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(164,192,230,0.14)] pt-3 font-mono text-[11px] tracking-[0.12em] text-[#A4B0C2]">
              <span>INFORMATICS ENGINEERING</span>
              <span className="text-[#738198]">SRIWIJAYA UNIVERSITY</span>
            </div>
          </FadeInUp>

          {/* RIGHT COLUMN — Expressive Typography + Static Profile Panel */}
          <div className="lg:col-span-7">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#78B7FF]">
                <span className="h-1.5 w-1.5 bg-[#2463EB]" />
                <span>{aboutContent.label}</span>
              </div>
            </FadeInUp>

            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                {aboutContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {aboutContent.headingLine2}
              </MaskLineReveal>
            </h2>

            <StaggerGroup
              stagger={0.08}
              delayChildren={0.1}
              className="mt-6 max-w-[60ch] space-y-4 text-[16px] lg:text-[17px] leading-[1.75] text-[#A4B0C2]"
            >
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <StaggerItem key={idx} y={14}>
                  <p>{paragraph}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Compact Decorative Static Profile Panel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-7 max-w-[460px] rounded-xl border border-[rgba(164,192,230,0.16)] bg-[#0D1728]/90 p-4 sm:p-5 font-mono text-[12px] leading-[1.7]"
            >
              <div className="flex items-center justify-between border-b border-[rgba(164,192,230,0.12)] pb-2.5 mb-3 text-[11px]">
                <span translate="no" className="text-[#78B7FF] font-semibold">
                  {personalIdentity.developerProfilePanel.command}
                </span>
                <span className="text-[#738198]">DEV_LOG / 2026</span>
              </div>
              <dl className="space-y-1">
                {personalIdentity.developerProfilePanel.entries.map(
                  (entry) => (
                    <div key={entry.key} className="flex gap-2">
                      <dt className="text-[#738198] shrink-0">{entry.key}:</dt>
                      <dd translate="no" className="text-[#E4EDF9]">
                        {entry.value}
                      </dd>
                    </div>
                  )
                )}
              </dl>
            </motion.div>

            <FadeInUp delay={0.2} className="mt-8">
              <MagneticHover>
                <Link
                  href={aboutContent.ctaHref}
                  className="group btn-primary-gradient inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-[15px] font-semibold text-[#F4F7FC]"
                >
                  <span>{aboutContent.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticHover>
            </FadeInUp>
          </div>
        </div>

        {/* Four-Column Animated Statistics Row */}
        <Statistics />
      </div>
    </section>
  );
}
