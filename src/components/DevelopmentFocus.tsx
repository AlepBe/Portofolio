"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  developmentFocusCards,
  developmentFocusContent,
} from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function DevelopmentFocus() {
  return (
    <section
      id="focus"
      className="relative bg-[#080D18] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>{developmentFocusContent.sectionIndex}</span>
                <span className="h-px w-8 bg-[rgba(120,183,255,0.3)]" />
                <span className="text-[#738198]">SYSTEM.DOMAINS</span>
              </div>
            </FadeInUp>
            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                {developmentFocusContent.headingLine1}
              </MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                {developmentFocusContent.headingLine2}
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp
            delay={0.14}
            className="lg:col-span-4 lg:text-right font-mono text-[11px] tracking-[0.14em] text-[#738198] lg:pb-1"
          >
            <p>DEVELOPMENT LOG / 2026</p>
            <p className="mt-1 text-[#A4B0C2]">STACK: NEXT.JS + TYPESCRIPT</p>
          </FadeInUp>
        </div>

        {/* Clean, Balanced 3-Column × 2-Row Grid (Uniform Image Heights = Zero Blank Voids) */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developmentFocusCards.map((card, idx) => (
            <motion.article
              key={card.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: (idx % 3) * 0.08,
                ease: EASE_EDITORIAL,
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(164,192,230,0.14)] bg-[#101D30]/90 transition-[border-color,background-color] duration-200 hover:border-[#78B7FF]/45 hover:bg-[#14243A]"
            >
              {/* Authentic Documentation Preview with Crisp Zoom */}
              <div className="relative w-full aspect-[1024/558] overflow-hidden border-b border-[rgba(164,192,230,0.12)] bg-[#060B14]">
                <img
                  src={card.previewImage}
                  alt={card.previewAlt}
                  width={1024}
                  height={558}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Tight, Balanced Editorial Text Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] tracking-[0.14em] text-[#738198]">
                  <span className="text-[#78B7FF]">{card.index}</span>
                  <span className="truncate">{card.systemNote}</span>
                </div>

                <h3 className="font-display mt-2.5 text-[20px] lg:text-[21px] font-bold leading-[1.2] tracking-[-0.025em] text-[#F4F7FC]">
                  {card.title}
                </h3>

                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#A4B0C2]">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
