"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { personalIdentity, socialLinks } from "@/data/portfolio";
import { SocialBrandIcon } from "./SocialIcons";
import {
  AnimatedLine,
  EASE_EDITORIAL,
  FadeInUp,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalIdentity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative bg-[#080D18] py-14 lg:py-18">
      <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <FadeInUp>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                09 / CONTACT CHANNELS
              </p>
            </FadeInUp>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>
                Direct Channels &amp; Profiles.
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp delay={0.12}>
            <p className="max-w-[44ch] text-[15.5px] leading-[1.7] text-[#A4B0C2]">
              Reach out via email or connect on GitHub, LinkedIn, and Instagram
              for web development internships, collaborations, or project
              discussions.
            </p>
          </FadeInUp>
        </div>

        {/* Hairline-Divided Architectural Directory */}
        <div className="mt-10">
          <AnimatedLine className="h-px w-full bg-[rgba(164,192,230,0.18)]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[rgba(164,192,230,0.14)]">
            {/* Email Channel */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="flex flex-col justify-between py-6 sm:pr-6 lg:pr-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#738198]">
                  Email
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC] cursor-pointer rounded-sm"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1 text-emerald-400"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>COPIED</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>COPY</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              <a
                href={`mailto:${personalIdentity.email}`}
                translate="no"
                className="group mt-4 inline-flex items-center gap-1.5 break-all text-[15.5px] font-semibold text-[#F4F7FC] transition-colors duration-150 hover:text-[#78B7FF]"
              >
                <span>{personalIdentity.email}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[#78B7FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </motion.div>

            {/* External Profiles */}
            {socialLinks.map((social, idx) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: (idx + 1) * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="group flex flex-col justify-between py-6 sm:px-6 lg:px-7 last:lg:pr-0 transition-colors duration-150 hover:bg-[#101D30]/45"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#738198] transition-colors duration-150 group-hover:text-[#A4B0C2]">
                    <SocialBrandIcon name={social.name} className="w-4 h-4" />
                    <span>{social.label}</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#738198] transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#78B7FF]"
                    aria-hidden="true"
                  />
                </div>

                <span
                  translate="no"
                  className="mt-4 font-display text-[17px] font-bold text-[#F4F7FC] transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-[#78B7FF]"
                >
                  {social.handle}
                </span>
              </motion.a>
            ))}
          </div>

          <AnimatedLine
            delay={0.16}
            className="h-px w-full bg-[rgba(164,192,230,0.18)]"
          />
        </div>
      </div>
    </section>
  );
}
