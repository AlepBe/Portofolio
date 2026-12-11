"use client";

import React from "react";
import { motion } from "framer-motion";
import { technicalSkills, technicalSkillsContent } from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

/**
 * Balanced 12-column Bento layout with zero awkward voids:
 * Row 1: 3 equal 4-col plates (each has 5 technologies)
 * Row 2: 5-col UI/UX plate + 7-col Digital Product Understanding plate
 */
const bentoSpans = [
  "md:col-span-1 lg:col-span-4",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-1 lg:col-span-5",
  "md:col-span-1 lg:col-span-7",
];

export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      className="relative bg-[#0D1728] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>{technicalSkillsContent.sectionIndex}</span>
                <span className="h-px w-8 bg-[rgba(120,183,255,0.3)]" />
                <span className="text-[#738198]">STACK.MATRIX</span>
              </div>
            </FadeInUp>
            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                {technicalSkillsContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {technicalSkillsContent.headingLine2}
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[16px] leading-[1.72] text-[#A4B0C2]">
              {technicalSkillsContent.supportingText}
            </p>
          </FadeInUp>
        </div>

        {/* Balanced 12-Column Bento Skills Grid */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {technicalSkills.map((skill, index) => {
            const isWebPlate = index === 1;

            return (
              <motion.article
                key={skill.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -4 }}
                className={`group relative overflow-hidden rounded-2xl border p-6 lg:p-7 transition-[border-color,background-color] duration-200 hover:border-[#78B7FF]/45 ${
                  isWebPlate
                    ? "border-[rgba(120,183,255,0.24)] bg-gradient-to-br from-[#14243A] via-[#122238] to-[#0E1B2F]"
                    : "border-[rgba(164,192,230,0.14)] bg-[#14243A]/85 hover:bg-[#192B42]/90"
                } ${bentoSpans[index]}`}
              >
                {isWebPlate ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 h-32 w-48 bg-dot-matrix opacity-35 mask-radial-fade"
                  />
                ) : null}

                {/* Oversized Translucent Index Number */}
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute right-5 top-4 select-none tabular-nums text-[60px] lg:text-[72px] font-extrabold leading-none tracking-[-0.045em] text-[#78B7FF]/[0.085] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#78B7FF]/[0.15]"
                >
                  {skill.number}
                </span>

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="pr-12">
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#78B7FF]">
                      {skill.tag}
                    </span>

                    <h3 className="font-display mt-2.5 text-[22px] lg:text-[24px] font-bold leading-[1.15] tracking-[-0.025em] text-[#F4F7FC]">
                      {skill.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.7] text-[#A4B0C2]">
                      {skill.description}
                    </p>
                  </div>

                  {/* Compact Monospace Technology Identifiers */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[rgba(164,192,230,0.12)] pt-4">
                    {skill.technologies.map((tech) => (
                      <span
                        key={tech}
                        translate="no"
                        className="rounded-md border border-[rgba(164,192,230,0.18)] bg-[#080D18]/75 px-3 py-1 font-mono text-[12px] font-medium text-[#E4EDF9] transition-[border-color,color] duration-150 group-hover:border-[#78B7FF]/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
