"use client";

import React from "react";
import { motion } from "framer-motion";
import { educationContent, educationTimeline } from "@/data/portfolio";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  AnimatedLine,
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function EducationJourney() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#0D1728] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <BlueprintBackdrop showColumns showGrain showCrosshairs />

      <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>{educationContent.sectionIndex}</span>
                <span className="h-px w-8 bg-[rgba(120,183,255,0.3)]" />
                <span className="text-[#738198]">TIMELINE.AXIS</span>
              </div>
            </FadeInUp>
            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                {educationContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {educationContent.headingLine2}
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[16px] leading-[1.72] text-[#A4B0C2]">
              {educationContent.rightDescription}
            </p>
          </FadeInUp>
        </div>

        {/* Horizontal Editorial Blueprint Timeline (Desktop) / Vertical (Mobile) */}
        <div className="mt-12 lg:mt-14 relative">
          <AnimatedLine
            direction="horizontal"
            delay={0.1}
            className="hidden lg:block absolute left-0 right-0 top-[7px] h-px bg-[rgba(164,192,230,0.26)]"
          />

          <AnimatedLine
            direction="vertical"
            delay={0.1}
            className="lg:hidden absolute left-[7px] top-2 bottom-2 w-px bg-[rgba(164,192,230,0.26)]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {educationTimeline.map((entry, idx) => (
              <motion.article
                key={entry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative pl-9 lg:pl-0 lg:pt-9"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 20,
                    delay: 0.18 + idx * 0.1,
                  }}
                  className="absolute left-0 top-1.5 lg:top-0 h-[15px] w-[15px] rounded-full border-2 border-[#78B7FF] bg-[#0D1728] transition-colors duration-200 group-hover:bg-[#2463EB]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11.5px] tracking-[0.14em]">
                  <span className="tabular-nums font-semibold text-[#78B7FF]">
                    {entry.period}
                  </span>
                  <span className="text-[#738198]">{entry.meta}</span>
                </div>

                <div className="mt-3.5 border-t border-[rgba(164,192,230,0.14)] pt-5">
                  <h3 className="font-display text-[26px] lg:text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#F4F7FC] transition-transform duration-200 group-hover:translate-x-1">
                    {entry.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-[13px] tracking-[0.06em] text-[#DCEBFF]">
                    {entry.institution}
                  </p>

                  <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.74] text-[#A4B0C2]">
                    {entry.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
