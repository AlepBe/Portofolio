"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { tellinternProject } from "@/data/projects";
import ProjectGallery from "./ProjectGallery";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MagneticHover,
  MaskLineReveal,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

export default function TellInternCaseStudy() {
  const project = tellinternProject;

  return (
    <main id="main-content" className="min-h-screen bg-[#071A2D] text-white">
      {/* CASE STUDY HERO — TELLINTERN RED & DARK NAVY IDENTITY */}
      <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <BlueprintBackdrop showColumns showGrain showCrosshairs />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-6%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(214,0,0,0.32)_0%,rgba(7,26,45,0)_70%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          >
            <Link
              href="/#projects"
              className="link-editorial inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] text-white/75 transition-colors duration-150 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>BACK TO FEATURED PROJECTS</span>
            </Link>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]"
              >
                <span>CASE_STUDY.01</span>
                <span className="h-px w-8 bg-[#D60000]/70" />
                <span className="text-white/65">GPS / QR / FACE API</span>
              </motion.div>

              <h1
                translate="no"
                className="font-display mt-4 text-[clamp(2.8rem,6vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white"
              >
                <MaskLineReveal immediate delay={0.14}>
                  {project.name}
                </MaskLineReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
                className="mt-3 text-[18px] sm:text-[20px] italic font-medium text-[#FFB8B8]"
              >
                {project.tagline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: EASE_EDITORIAL }}
                className="mt-6 max-w-[54ch] text-[16.5px] lg:text-[17.5px] leading-[1.78] text-white/80"
              >
                {project.shortDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: EASE_EDITORIAL }}
                className="mt-7 flex flex-wrap gap-2"
              >
                {project.techBadges.map((badge) => (
                  <span
                    key={badge}
                    translate="no"
                    className="rounded-md border border-white/15 bg-[#102B46] px-3 py-1.5 font-mono text-[12px] font-medium text-white"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45, ease: EASE_EDITORIAL }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <MagneticHover>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#D60000] px-7 py-4 text-[15px] font-semibold text-white transition-[filter] duration-150 hover:brightness-110"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticHover>
                <a
                  href="#tellintern-gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-6 py-4 text-[15px] font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/45 hover:bg-white/[0.12]"
                >
                  <span>Interface Documentation</span>
                </a>
              </motion.div>
            </div>

            {/* Hero Preview Frame */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_EDITORIAL }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[20px] border border-white/16 bg-[#04111E] shadow-[0_28px_60px_-18px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-black/25 px-4 py-2.5 font-mono text-[11px] text-white/65">
                  <span translate="no">absensi-magangbs.vercel.app</span>
                  <span className="text-[#FF8A8A]">LIVE.VERCEL</span>
                </div>
                <div className="aspect-[1024/558] w-full bg-[#071A2D]">
                  <img
                    src={project.featuredDesktopImage.src}
                    alt={project.featuredDesktopImage.alt}
                    width={project.featuredDesktopImage.width}
                    height={project.featuredDesktopImage.height}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OVERVIEW, PROBLEM CONTEXT & OBJECTIVES */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <FadeInUp className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                01 / PROJECT OVERVIEW
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                Verified Attendance in One Streamlined Flow
              </h2>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.78] text-white/80">
                {project.overview}
              </p>
            </FadeInUp>

            <FadeInUp delay={0.12} className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                02 / PROBLEM CONTEXT
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                Addressing Attendance Verification Challenges
              </h2>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.78] text-white/80">
                {project.problemContext}
              </p>
            </FadeInUp>
          </div>

          <div className="mt-16 border-t border-white/12 pt-12">
            <FadeInUp>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                03 / PROJECT OBJECTIVES
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[32px] font-bold tracking-[-0.03em] text-white">
                What TELLINTERN Aims to Achieve
              </h2>
            </FadeInUp>

            <StaggerGroup
              stagger={0.08}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {project.objectives.map((objective, idx) => (
                <StaggerItem
                  key={idx}
                  className="flex items-start gap-4 border-t border-white/12 pt-5"
                >
                  <span className="font-mono tabular-nums text-[13px] font-semibold text-[#FF8A8A]">
                    0{idx + 1}
                  </span>
                  <p className="text-[15.5px] leading-[1.72] text-white/85">
                    {objective}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* MAIN FEATURES & TECHNOLOGY STACK */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#051322]">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeInUp className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                04 / MAIN FEATURES
              </p>
              <h2 className="font-display mt-3 text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] text-white">
                Documented Capabilities
              </h2>
              <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.72] text-white/75">
                Core features demonstrated across TELLINTERN&apos;s landing
                page, attendance dashboard, history filters, face enrollment,
                and intern profile screens.
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-white/12 pt-6">
                {project.coreFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-white/88"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D60000]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>

            <FadeInUp
              delay={0.14}
              className="lg:col-span-5 rounded-2xl border border-white/14 bg-[#0B2036] p-7 lg:p-8"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                05 / TECHNOLOGY STACK
              </p>
              <h2 className="font-display mt-2 text-[24px] font-bold text-white">
                Architecture &amp; Tools
              </h2>

              <dl className="mt-6 divide-y divide-white/10">
                {project.techStackTable.map((row) => (
                  <div
                    key={row.layer}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="font-mono text-[12px] text-[#8A96A6]">
                      {row.layer}
                    </dt>
                    <dd
                      translate="no"
                      className="text-right font-mono text-[13px] font-medium text-white"
                    >
                      {row.technology}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A96A6]">
                  Preserved Brand Palette
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[
                    { hex: "#D60000" },
                    { hex: "#071A2D" },
                    { hex: "#102B46" },
                    { hex: "#F4F6F8" },
                  ].map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="inline-flex items-center gap-2 font-mono text-[11.5px] text-white/80"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span translate="no">{swatch.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* INTERFACE DOCUMENTATION GALLERY */}
      <section
        id="tellintern-gallery"
        className="py-16 lg:py-24 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <FadeInUp>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
              06 / INTERFACE DOCUMENTATION
            </p>
            <h2 className="font-display mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] text-white">
              Actual Application Screens
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.72] text-white/75">
              Visual documentation of TELLINTERN across desktop and mobile
              viewports, preserving original light dashboard surfaces, red
              active actions, and dark navy landing visuals.
            </p>
          </FadeInUp>

          <div className="mt-10">
            <ProjectGallery
              screenshots={project.screenshots}
              accentColor={project.brand.primary}
              surfaceDark="#102B46"
            />
          </div>
        </div>
      </section>

      {/* DEVELOPMENT APPROACH & EDITABLE PERSONAL CONTRIBUTION */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#051322]">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <FadeInUp className="lg:col-span-6 rounded-2xl border border-white/12 bg-[#0B2036] p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                07 / DEVELOPMENT APPROACH
              </p>
              <h2 className="font-display mt-3 text-[26px] font-bold text-white">
                How the System Comes Together
              </h2>
              <ul className="mt-6 space-y-4">
                {project.developmentApproach.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-[15.5px] leading-[1.72] text-white/82"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D60000]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>

            <FadeInUp
              delay={0.12}
              className="lg:col-span-6 rounded-2xl border border-dashed border-[#D60000]/45 bg-[#0E243B] p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF8A8A]">
                  08 / PERSONAL CONTRIBUTION
                </p>
                <span className="font-mono text-[11px] text-[#FFB3B3]">
                  EDITABLE FIELD
                </span>
              </div>

              <h2 className="font-display mt-3 text-[26px] font-bold text-white">
                {project.personalContribution.roleTitle}
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.72] text-white/80">
                {project.personalContribution.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {project.personalContribution.responsibilities.map(
                  (resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-white/80"
                    >
                      <span className="font-mono tabular-nums text-[12px] font-semibold text-[#FF8A8A] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{resp}</span>
                    </li>
                  )
                )}
              </ul>

              <p className="mt-6 font-mono text-[11.5px] text-[#8A96A6]">
                {project.personalContribution.configHint}
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* BOTTOM CASE STUDY NAVIGATION */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto flex max-w-[1340px] flex-col sm:flex-row items-center justify-between gap-6 px-6 md:px-10 xl:px-[50px]">
          <MagneticHover>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D60000] px-7 py-4 text-[15px] font-semibold text-white transition-[filter] duration-150 hover:brightness-110"
            >
              <span>Open Live TELLINTERN App</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticHover>

          <Link
            href="/projects/sigap-umkm"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/22 bg-white/[0.05] px-7 py-4 text-[15px] font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/45 hover:bg-white/[0.12]"
          >
            <span>Next Case Study: SIGAP UMKM</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
