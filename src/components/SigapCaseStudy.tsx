"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { sigapProject } from "@/data/projects";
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

export default function SigapCaseStudy() {
  const project = sigapProject;

  return (
    <main id="main-content" className="min-h-screen bg-[#08172B] text-white">
      {/* CASE STUDY HERO — SIGAP UMKM BLUE & DEEP NAVY IDENTITY */}
      <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <BlueprintBackdrop showColumns showGrain showCrosshairs />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-6%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(109,155,202,0.32)_0%,rgba(8,23,43,0)_70%)] blur-3xl"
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
                className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]"
              >
                <span>CASE_STUDY.02</span>
                <span className="h-px w-8 bg-[#6D9BCA]/70" />
                <span className="text-white/65">FINTECH / UMKM ECOSYSTEM</span>
              </motion.div>

              {project.recognition ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5B85C]/42 bg-[#E5B85C]/[0.1] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#F5D38A]"
                >
                  <Trophy
                    className="w-3.5 h-3.5 shrink-0 text-[#E5B85C]"
                    aria-hidden="true"
                  />
                  <span>{project.recognition.badge}</span>
                </motion.div>
              ) : null}

              <h1
                translate="no"
                className="font-display mt-4 text-[clamp(2.8rem,6vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white"
              >
                <MaskLineReveal immediate delay={0.14}>
                  {project.name}
                </MaskLineReveal>
              </h1>

              {project.tagline ? (
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
                  className="mt-3 text-[18px] sm:text-[20px] italic font-medium text-[#B8D8F8]"
                >
                  &ldquo;{project.tagline}&rdquo;
                </motion.p>
              ) : null}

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
                    className="rounded-md border border-[#6D9BCA]/30 bg-[#416B9D]/22 px-3 py-1.5 font-mono text-[12px] font-medium text-[#EAF3FC]"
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
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#416B9D] px-7 py-4 text-[15px] font-semibold text-white transition-[filter] duration-150 hover:brightness-110"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticHover>
                <a
                  href="#sigap-gallery"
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
              <div className="overflow-hidden rounded-[20px] border border-[#6D9BCA]/28 bg-[#05101F] shadow-[0_28px_60px_-18px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-black/25 px-4 py-2.5 font-mono text-[11px] text-white/65">
                  <span translate="no">sigap-umkm.vercel.app</span>
                  <span className="text-[#8BB8E8]">LIVE.VERCEL</span>
                </div>
                <div className="aspect-[1024/558] w-full bg-[#08172B]">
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

      {/* COMPETITION RECOGNITION SECTION */}
      {project.recognition ? (
        <section
          id="sigap-recognition"
          aria-labelledby="sigap-recognition-heading"
          className="relative overflow-hidden py-16 lg:py-22 border-b border-white/10 bg-[#061224]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(229,184,92,0.12)_0%,rgba(6,18,36,0)_72%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(65,107,157,0.22)_0%,rgba(6,18,36,0)_72%)] blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* LEFT — Context & Storytelling */}
              <div className="lg:col-span-6">
                <FadeInUp>
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#E5B85C]">
                    <span>{project.recognition.sectionLabel.toUpperCase()}</span>
                    <span className="h-px w-8 bg-[#E5B85C]/45" />
                    <span className="text-[#8BB8E8]">IPB UNIVERSITY</span>
                  </div>
                </FadeInUp>

                <h2
                  id="sigap-recognition-heading"
                  className="font-display mt-4 text-[clamp(2.2rem,4.3vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white"
                >
                  <MaskLineReveal delay={0.06}>
                    {project.recognition.sectionHeadingLine1}
                  </MaskLineReveal>
                  <MaskLineReveal
                    delay={0.14}
                    className="italic font-semibold text-[#EAF3FC]"
                  >
                    {project.recognition.sectionHeadingLine2}
                  </MaskLineReveal>
                </h2>

                <FadeInUp delay={0.14}>
                  <p className="mt-6 max-w-[54ch] text-[16.5px] leading-[1.78] text-white/85">
                    {project.recognition.supportingDescription}
                  </p>
                  <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.75] text-[#A4B8D1]">
                    {project.recognition.storytellingNote}
                  </p>
                </FadeInUp>
              </div>

              {/* RIGHT — Official Award Presentation Plate */}
              <FadeInUp delay={0.16} className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[22px] border border-[#E5B85C]/35 bg-gradient-to-br from-[#0D213B] via-[#09192E] to-[#08172B] p-7 sm:p-9 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.8)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#416B9D]/40 via-[#E5B85C] to-[#416B9D]/40"
                  />

                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B85C]">
                        National Achievement
                      </span>
                      <p className="font-display mt-2 text-[clamp(2.4rem,4.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[#F5D38A]">
                        {project.recognition.awardDisplay}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5B85C]/40 bg-[#E5B85C]/12 text-[#F5D38A]">
                      <Trophy className="w-6 h-6" aria-hidden="true" />
                    </div>
                  </div>

                  <dl className="mt-6 divide-y divide-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-3.5">
                      <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#8BB8E8]">
                        Competition
                      </dt>
                      <dd className="text-[15.5px] font-semibold text-white sm:text-right">
                        {project.recognition.competition}
                      </dd>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-3.5">
                      <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#8BB8E8]">
                        Event
                      </dt>
                      <dd className="text-[15.5px] font-semibold text-white sm:text-right">
                        {project.recognition.event}
                      </dd>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-3.5">
                      <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#8BB8E8]">
                        Institution
                      </dt>
                      <dd className="text-[15.5px] font-semibold text-white sm:text-right">
                        {project.recognition.institution}
                      </dd>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-3.5">
                      <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#8BB8E8]">
                        Year
                      </dt>
                      <dd className="font-mono tabular-nums text-[15px] font-semibold text-[#F5D38A] sm:text-right">
                        {project.recognition.year}
                      </dd>
                    </div>
                  </dl>

                  {/* Optional Official Award Evidence Image */}
                  {project.recognition.evidenceImage ? (
                    <figure className="mt-6 overflow-hidden rounded-xl border border-white/14 bg-[#06111F]">
                      <img
                        src={project.recognition.evidenceImage.src}
                        alt={project.recognition.evidenceImage.alt}
                        width={project.recognition.evidenceImage.width}
                        height={project.recognition.evidenceImage.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain"
                      />
                      <figcaption className="border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-white/65">
                        {project.recognition.evidenceImage.caption}
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>
      ) : null}

      {/* OVERVIEW, PROBLEM CONTEXT & OBJECTIVES */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <FadeInUp className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                01 / PROJECT OVERVIEW
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                Unified Financial Ecosystem for UMKM
              </h2>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.78] text-white/80">
                {project.overview}
              </p>
            </FadeInUp>

            <FadeInUp delay={0.12} className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                02 / PROBLEM CONTEXT
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                Closing the Financial Readiness Gap
              </h2>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.78] text-white/80">
                {project.problemContext}
              </p>
            </FadeInUp>
          </div>

          <div className="mt-16 border-t border-white/12 pt-12">
            <FadeInUp>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                03 / PROJECT OBJECTIVES
              </p>
              <h2 className="font-display mt-3 text-[28px] lg:text-[32px] font-bold tracking-[-0.03em] text-white">
                Empowering Better Financial Records &amp; Financing Access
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
                  <span className="font-mono tabular-nums text-[13px] font-semibold text-[#8BB8E8]">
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

      {/* CORE MODULES & LAYERED TECHNOLOGY STACK */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#061224]">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <FadeInUp>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                  04 / CORE MODULES
                </p>
                <h2 className="font-display mt-3 text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] text-white">
                  Documented Platform Modules
                </h2>
              </FadeInUp>

              <StaggerGroup
                stagger={0.08}
                className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {project.modules?.map((mod, idx) => (
                  <motion.div
                    key={mod.title}
                    variants={{
                      hidden: { opacity: 0, y: 22 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, ease: EASE_EDITORIAL },
                      },
                    }}
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-[#6D9BCA]/20 bg-[#0C1F38] p-6 transition-[border-color] duration-150 hover:border-[#6D9BCA]/45"
                  >
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#8BB8E8]">
                      MOD.0{idx + 1}
                    </span>
                    <h3 className="font-display mt-2 text-[19px] font-bold text-[#EAF3FC]">
                      {mod.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {mod.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-white/78"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#6D9BCA]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </StaggerGroup>
            </div>

            <FadeInUp
              delay={0.14}
              className="lg:col-span-5 rounded-2xl border border-[#6D9BCA]/24 bg-[#0C1F38] p-7 lg:p-8"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                05 / TECHNOLOGY STACK
              </p>
              <h2 className="font-display mt-2 text-[24px] font-bold text-white">
                Full Layered Architecture
              </h2>

              <dl className="mt-6 divide-y divide-white/10">
                {project.techStackTable.map((row) => (
                  <div
                    key={row.layer}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <dt className="font-mono text-[12px] text-[#8A98AA]">
                      {row.layer}
                    </dt>
                    <dd
                      translate="no"
                      className="text-right font-mono text-[12.5px] font-medium text-[#EAF3FC]"
                    >
                      {row.technology}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A98AA]">
                  Preserved Brand Palette
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[
                    { hex: "#08172B" },
                    { hex: "#416B9D" },
                    { hex: "#6D9BCA" },
                    { hex: "#EAF3FC" },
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
        id="sigap-gallery"
        className="py-16 lg:py-24 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <FadeInUp>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
              06 / INTERFACE DOCUMENTATION
            </p>
            <h2 className="font-display mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] text-white">
              Actual Application Screens
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.72] text-white/75">
              Authentic screenshots of SIGAP UMKM covering the landing page,
              business overview dashboard, alternative credit score simulator,
              financing marketplace, business profile, mobile bookkeeping, and
              financial literacy modules.
            </p>
          </FadeInUp>

          <div className="mt-10">
            <ProjectGallery
              screenshots={project.screenshots}
              accentColor={project.brand.primary}
              surfaceDark="#0E223D"
            />
          </div>
        </div>
      </section>

      {/* DEVELOPMENT APPROACH & EDITABLE PERSONAL CONTRIBUTION */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#061224]">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <FadeInUp className="lg:col-span-6 rounded-2xl border border-[#6D9BCA]/20 bg-[#0C1F38] p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                07 / DEVELOPMENT APPROACH
              </p>
              <h2 className="font-display mt-3 text-[26px] font-bold text-white">
                Engineering Financial Clarity
              </h2>
              <ul className="mt-6 space-y-4">
                {project.developmentApproach.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-[15.5px] leading-[1.72] text-white/82"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#6D9BCA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>

            <FadeInUp
              delay={0.12}
              className="lg:col-span-6 rounded-2xl border border-dashed border-[#6D9BCA]/45 bg-[#102644] p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#8BB8E8]">
                  08 / PERSONAL CONTRIBUTION
                </p>
                <span className="font-mono text-[11px] text-[#B5D5F5]">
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
                      <span className="font-mono tabular-nums text-[12px] font-semibold text-[#8BB8E8] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{resp}</span>
                    </li>
                  )
                )}
              </ul>

              <p className="mt-6 font-mono text-[11.5px] text-[#8A98AA]">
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
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#416B9D] px-7 py-4 text-[15px] font-semibold text-white transition-[filter] duration-150 hover:brightness-110"
            >
              <span>Open Live SIGAP UMKM App</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticHover>

          <Link
            href="/projects/tellintern"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/22 bg-white/[0.05] px-7 py-4 text-[15px] font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/45 hover:bg-white/[0.12]"
          >
            <span>View Case Study: TELLINTERN</span>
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
