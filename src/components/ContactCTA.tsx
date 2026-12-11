"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { contactCtaContent, personalIdentity } from "@/data/portfolio";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MagneticHover,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function ContactCTA() {
  return (
    <section className="relative bg-[#080D18] pt-16 pb-8 lg:pt-22 lg:pb-10">
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="relative overflow-hidden rounded-[26px] border border-[rgba(120,183,255,0.22)] bg-gradient-to-br from-[#0F2140] via-[#13294B] to-[#0B172A]"
        >
          <BlueprintBackdrop showColumns={false} showGrain showCrosshairs />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(36,99,235,0.38)_0%,rgba(120,183,255,0.1)_46%,rgba(8,13,24,0)_74%)] blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 xl:p-14">
              <FadeInUp>
                <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                  <span>{contactCtaContent.sectionIndex}</span>
                  <span className="h-px w-8 bg-[rgba(120,183,255,0.35)]" />
                  <span className="text-[#A4B0C2]">AVAILABLE</span>
                </div>
              </FadeInUp>

              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
                <MaskLineReveal delay={0.06}>
                  {contactCtaContent.headingLine1}
                </MaskLineReveal>
                <MaskLineReveal
                  delay={0.14}
                  className="italic font-semibold text-[#DCEBFF]"
                >
                  {contactCtaContent.headingLine2}
                </MaskLineReveal>
              </h2>

              <FadeInUp delay={0.16}>
                <p className="mt-5 max-w-[48ch] text-[16px] lg:text-[17px] leading-[1.72] text-[#C5D3E6]">
                  {contactCtaContent.supportingText}
                </p>
              </FadeInUp>

              <FadeInUp delay={0.22} className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticHover>
                  <Link
                    href={contactCtaContent.ctaHref}
                    className="group btn-primary-gradient inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-[15px] font-semibold text-[#F4F7FC]"
                  >
                    <span>{contactCtaContent.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticHover>
              </FadeInUp>
            </div>

            {/* RIGHT — TRANSPARENT PORTRAIT FLUSH WITH BANNER BOTTOM */}
            <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end px-6 lg:pr-10 pt-2 lg:pt-6">
              <div className="relative flex h-[310px] sm:h-[360px] lg:h-[400px] w-full max-w-[340px] items-start justify-center overflow-hidden">
                <img
                  src={personalIdentity.portraitPath}
                  alt="Alif Salsabil Salam"
                  width={576}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="w-[88%] max-w-[330px] h-auto object-contain object-top drop-shadow-[0_20px_34px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
