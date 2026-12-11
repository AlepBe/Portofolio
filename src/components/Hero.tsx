"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { personalIdentity, socialLinks } from "@/data/portfolio";
import { SocialBrandIcon } from "./SocialIcons";
import {
  BlueprintBackdrop,
  HeroBlueprintCursorLayer,
} from "./BlueprintMotion";
import {
  EASE_EDITORIAL,
  MagneticHover,
  MaskLineReveal,
} from "./MotionPrimitives";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080D18] border-b border-[rgba(164,192,230,0.14)]"
    >
      {/* Technical Blueprint Grid, 12-Col Guides, Crosshairs & Grain */}
      <BlueprintBackdrop showColumns showGrain showCrosshairs />

      {/* Pointer-Responsive Ambient Light & Shifting Watermark */}
      <HeroBlueprintCursorLayer />

      {/* Main Editorial Hero Canvas */}
      <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* DESKTOP ASYMMETRIC EDITORIAL LAYOUT (lg and up) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:min-h-[680px] xl:min-h-[750px] pt-8 xl:pt-10 pb-0">
          {/* LEFT COLUMN — Expressive Display + CTA + Bottom Intro */}
          <div className="col-span-4 flex flex-col justify-between pb-12 xl:pb-14 z-20">
            <div className="pt-4 xl:pt-6">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
                className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#78B7FF]/90"
              >
                <span>00 / PORTFOLIO</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: "left" }}
                  className="h-px w-8 bg-[rgba(120,183,255,0.35)]"
                />
                <span className="text-[#738198]">EST. 2025</span>
              </motion.div>

              <h1
                translate="no"
                className="font-display text-[clamp(4.4rem,8vw,7.8rem)] font-extrabold italic leading-[0.88] tracking-[-0.04em] text-[#F4F7FC]"
              >
                <MaskLineReveal immediate delay={0.12}>
                  I&apos;M
                </MaskLineReveal>
                <MaskLineReveal immediate delay={0.22}>
                  {personalIdentity.firstName}
                </MaskLineReveal>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: EASE_EDITORIAL }}
                className="mt-8 xl:mt-9"
              >
                <MagneticHover>
                  <Link
                    href="#contact"
                    className="group btn-primary-gradient inline-flex items-center gap-3 rounded-full px-8 py-4 text-[15px] xl:text-[16px] font-semibold text-[#F4F7FC]"
                  >
                    <span>Let&apos;s Discuss</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticHover>
              </motion.div>
            </div>

            {/* LEFT BOTTOM INTRO */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: EASE_EDITORIAL }}
              className="max-w-[345px] pt-8"
            >
              <div className="mb-3.5 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-[#2463EB]" />
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.56, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: "left" }}
                  className="h-px w-10 bg-[rgba(164,192,230,0.28)]"
                />
                <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#738198]">
                  SRIWIJAYA UNIVERSITY
                </span>
              </div>
              <p className="text-[15.5px] leading-[1.7] text-[#A4B0C2]">
                {personalIdentity.heroBottomIntro}
              </p>
            </motion.div>
          </div>

          {/* CENTER COLUMN — FULL-BODY TRANSPARENT PORTRAIT ANCHORED TO BOTTOM */}
          <div className="col-span-4 relative flex items-end justify-center z-10 pointer-events-none">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.18, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: "top" }}
              className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[rgba(120,183,255,0.16)] to-transparent"
            />
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
              className="relative z-10 flex w-full items-end justify-center"
            >
              <img
                src={personalIdentity.portraitPath}
                alt="Alif Salsabil Salam, Web Developer"
                width={576}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="relative z-10 h-[560px] xl:h-[690px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </div>

          {/* RIGHT COLUMN — Top Follow Me + Short Intro, Bottom Stacked Title */}
          <div className="col-span-4 flex flex-col justify-between items-end text-right pb-12 xl:pb-14 z-20">
            {/* RIGHT TOP */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EASE_EDITORIAL }}
              className="pt-4 xl:pt-6 max-w-[300px] flex flex-col items-end"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78B7FF]">
                Follow Me
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Alif Salsabil Salam on ${social.name}`}
                    initial={{ opacity: 0, scale: 0.86 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.32 + idx * 0.07,
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(164,192,230,0.2)] bg-[#101D30]/90 text-[#F4F7FC] transition-[background-color,border-color] duration-150 hover:border-[#78B7FF]/60 hover:bg-[#2463EB]"
                  >
                    <SocialBrandIcon name={social.name} className="w-[18px] h-[18px]" />
                  </motion.a>
                ))}
              </div>

              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#A4B0C2]">
                {personalIdentity.heroShortIntro}
              </p>
            </motion.div>

            {/* RIGHT BOTTOM */}
            <div className="pt-8 flex flex-col items-end">
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.38, ease: EASE_EDITORIAL }}
                className="mb-3 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-[#738198]"
              >
                <span>SYSTEM: WEB APPLICATION</span>
                <span className="h-1.5 w-1.5 bg-[#78B7FF]/70" />
              </motion.div>
              <h2 className="font-display text-[44px] xl:text-[60px] 2xl:text-[68px] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-[#F4F7FC]">
                <MaskLineReveal immediate delay={0.42}>
                  WEB
                </MaskLineReveal>
                <MaskLineReveal immediate delay={0.5}>
                  DEVELOPER
                </MaskLineReveal>
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.6, ease: EASE_EDITORIAL }}
                className="mt-3.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#78B7FF]"
              >
                {personalIdentity.status}
              </motion.p>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET STACKED LAYOUT (< lg) */}
        <div className="flex flex-col lg:hidden pt-8 pb-12 gap-7">
          <div className="flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="mb-3.5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#78B7FF]"
            >
              <span>00 / PORTFOLIO</span>
              <span className="h-px w-6 bg-[rgba(120,183,255,0.35)]" />
              <span className="text-[#738198]">EST. 2025</span>
            </motion.div>

            <h1
              translate="no"
              className="font-display text-[clamp(4rem,16vw,5.4rem)] font-extrabold italic leading-[0.88] tracking-[-0.04em] text-[#F4F7FC]"
            >
              <MaskLineReveal immediate delay={0.08}>
                I&apos;M
              </MaskLineReveal>
              <MaskLineReveal immediate delay={0.18}>
                {personalIdentity.firstName}
              </MaskLineReveal>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE_EDITORIAL }}
              className="mt-4"
            >
              <p className="font-display text-[28px] sm:text-[36px] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#F4F7FC]">
                WEB DEVELOPER
              </p>
              <p className="mt-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#78B7FF]">
                {personalIdentity.status}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_EDITORIAL }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <Link
                href="#contact"
                className="btn-primary-gradient inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold text-[#F4F7FC]"
              >
                <span>Let&apos;s Discuss</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.94 }}
                    aria-label={`Visit Alif Salsabil Salam on ${social.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(164,192,230,0.2)] bg-[#101D30] text-[#F4F7FC] transition-colors duration-150 hover:border-[#78B7FF]/60 hover:bg-[#2463EB]"
                  >
                    <SocialBrandIcon name={social.name} className="w-[18px] h-[18px]" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
            className="relative mx-auto flex w-full max-w-[340px] sm:max-w-[400px] items-end justify-center pt-2"
          >
            <img
              src={personalIdentity.portraitPath}
              alt="Alif Salsabil Salam, Web Developer"
              width={576}
              height={1024}
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-[420px] sm:h-[500px] w-auto object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.5)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[rgba(164,192,230,0.12)] pt-6"
          >
            <p className="text-[15px] leading-[1.7] text-[#A4B0C2]">
              {personalIdentity.heroBottomIntro}
            </p>
            <p className="text-[15px] leading-[1.7] text-[#A4B0C2]">
              {personalIdentity.heroShortIntro}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Subtle floor transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#080D18] to-transparent z-20"
      />
    </section>
  );
}
