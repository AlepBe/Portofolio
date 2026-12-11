"use client";

import React from "react";
import { motion } from "framer-motion";
import { experienceContent, experienceEntries } from "@/data/portfolio";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  AnimatedLine,
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-[#080D18] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <BlueprintBackdrop showColumns showGrain showCrosshairs />

      <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>{experienceContent.sectionIndex}</span>
                <span className="h-px w-8 bg-[rgba(120,183,255,0.3)]" />
                <span className="text-[#738198]">ROLES.TIMELINE</span>
              </div>
            </FadeInUp>

            <h2
              id="experience-heading"
              className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]"
            >
              <MaskLineReveal delay={0.06}>
                {experienceContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {experienceContent.headingLine2}
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[48ch] text-[16px] leading-[1.74] text-[#A4B0C2]">
              {experienceContent.supportingDescription}
            </p>
          </FadeInUp>
        </div>

        {/* DESKTOP: 3-Row Tight Editorial Horizontal Timeline (20% / 55% / 25%) */}
        <div className="mt-12 lg:mt-14 hidden lg:block">
          <AnimatedLine className="h-px w-full bg-[rgba(164,192,230,0.2)]" />

          <div className="grid grid-cols-[20%_55%_25%] items-center py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#738198]">
            <span>Index / Period</span>
            <span className="pl-6">Role &amp; Context</span>
            <span className="text-right">Organization</span>
          </div>

          <div className="divide-y divide-[rgba(164,192,230,0.14)] border-t border-[rgba(164,192,230,0.14)]">
            {experienceEntries.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative grid grid-cols-[20%_55%_25%] items-start py-7 xl:py-9 transition-colors duration-200 hover:bg-[#0D1728]/55"
              >
                {/* Left 20% — Oversized Number + Period */}
                <div className="pr-5">
                  <div className="flex items-start gap-2.5">
                    <span className="font-display tabular-nums text-[48px] xl:text-[56px] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#F4F7FC]/90 transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-[#78B7FF]">
                      {item.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 font-mono text-[11px] text-[#78B7FF]/45 transition-transform duration-300 group-hover:rotate-90"
                    >
                      +
                    </span>
                  </div>

                  <p
                    className={`mt-3.5 font-mono text-[11.5px] tracking-[0.1em] ${
                      item.isPeriodEditable
                        ? "text-[#78B7FF]/85"
                        : "text-[#A4B0C2]"
                    }`}
                  >
                    {item.period}
                  </p>
                </div>

                {/* Center 55% — Category, Role Title, Description */}
                <div className="px-6 border-l border-[rgba(164,192,230,0.12)]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78B7FF]">
                    {item.category}
                  </p>

                  <h3 className="font-display mt-2 text-[25px] xl:text-[29px] font-bold leading-[1.15] tracking-[-0.03em] text-[#F4F7FC] transition-transform duration-200 group-hover:translate-x-1">
                    {item.role}
                  </h3>

                  <p className="mt-2.5 max-w-[56ch] text-[15.5px] leading-[1.7] text-[#A4B0C2]">
                    {item.description}
                  </p>
                </div>

                {/* Right 25% — Organization Structurally Anchored with Hairline */}
                <div className="pl-6 border-l border-[rgba(164,192,230,0.12)] flex flex-col items-end text-right">
                  <div className="flex items-center gap-3 w-full justify-end mb-3">
                    <span
                      aria-hidden="true"
                      className="h-px w-8 bg-[rgba(164,192,230,0.22)] transition-[width,background-color] duration-300 group-hover:w-16 group-hover:bg-[#78B7FF]/75"
                    />
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#2463EB] transition-colors duration-200 group-hover:bg-[#78B7FF]"
                    />
                  </div>

                  <p
                    translate="no"
                    className="font-display text-[21px] xl:text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F4F7FC]"
                  >
                    {item.organization}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-[#738198]">
                    EXP.{item.number}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <AnimatedLine
            delay={0.2}
            className="h-px w-full bg-[rgba(164,192,230,0.2)]"
          />
        </div>

        {/* MOBILE & TABLET: Stacked Cards with Vertical Connecting Line */}
        <div className="mt-10 lg:hidden relative pl-7">
          <AnimatedLine
            direction="vertical"
            delay={0.1}
            className="absolute left-[6px] top-3 bottom-3 w-px bg-[rgba(164,192,230,0.24)]"
          />

          <div className="flex flex-col gap-5">
            {experienceEntries.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="relative rounded-2xl border border-[rgba(164,192,230,0.16)] bg-[#0D1728]/85 p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-7 h-[13px] w-[13px] rounded-full border-2 border-[#78B7FF] bg-[#080D18]"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[rgba(164,192,230,0.12)] pb-3.5">
                  <span className="font-display tabular-nums text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[#78B7FF]">
                    {item.number}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[#A4B0C2]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#78B7FF]">
                  {item.category}
                </p>

                <h3 className="font-display mt-1.5 text-[22px] sm:text-[24px] font-bold leading-[1.15] tracking-[-0.025em] text-[#F4F7FC]">
                  {item.role}
                </h3>

                <p
                  translate="no"
                  className="mt-1 font-display text-[16px] font-semibold text-[#DCEBFF]"
                >
                  {item.organization}
                </p>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#A4B0C2]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
