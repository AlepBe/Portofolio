"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FeaturedProjectData,
  sigapProject,
  tellinternProject,
} from "@/data/projects";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  EASE_EDITORIAL,
  FadeInUp,
  MagneticHover,
  MaskLineReveal,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

function ProjectShowcaseCard({ project }: { project: FeaturedProjectData }) {
  const desktopShots = project.screenshots.filter((s) => s.device === "desktop");
  const mobileShots = project.screenshots.filter((s) => s.device === "mobile");

  const [activeDesktopIdx, setActiveDesktopIdx] = useState(0);
  const [activeMobileIdx, setActiveMobileIdx] = useState(
    project.slug === "tellintern" ? 1 : 0
  );

  const currentDesktop =
    desktopShots[activeDesktopIdx] ?? project.featuredDesktopImage;
  const currentMobile =
    mobileShots[activeMobileIdx] ?? project.featuredMobileImage;

  const isTellintern = project.slug === "tellintern";
  const liveDomain = project.liveUrl.replace("https://", "").replace(/\/$/, "");
  const accentText = isTellintern ? "#FF8080" : "#8BB8E8";
  const systemSpec = isTellintern
    ? "GPS_RADIUS / QR_CHECKIN / FACE_API"
    : "BOOKKEEPING / CREDIT_SCORE / FINANCING";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      className="relative overflow-hidden rounded-[24px] border"
      style={{
        backgroundColor: project.brand.surfaceDark,
        borderColor: isTellintern
          ? "rgba(214, 0, 0, 0.3)"
          : "rgba(109, 155, 202, 0.3)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-30 mask-radial-fade"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[360px] w-[360px] rounded-full blur-3xl opacity-30"
        style={{
          background: isTellintern
            ? "radial-gradient(circle, rgba(214,0,0,0.42) 0%, rgba(7,26,45,0) 70%)"
            : "radial-gradient(circle, rgba(109,155,202,0.42) 0%, rgba(8,23,43,0) 70%)",
        }}
      />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10 xl:p-12">
        {/* Technical Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 font-mono text-[11px] tracking-[0.14em]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold" style={{ color: accentText }}>
              PROJ.{project.index}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-7"
              style={{
                backgroundColor: isTellintern
                  ? "rgba(214,0,0,0.65)"
                  : "rgba(109,155,202,0.65)",
              }}
            />
            <span className="text-white/75 uppercase">{systemSpec}</span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            translate="no"
            className="text-white/60 transition-colors duration-150 hover:text-white"
          >
            {liveDomain}
          </a>
        </div>

        {/* Clean Balanced 12-Col Layout: 5 cols Narrative + 7 cols Visual Mockups */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT — Project Narrative & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {project.recognition ? (
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B85C]/40 bg-[#E5B85C]/[0.1] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#F5D38A]">
                  <Trophy
                    className="w-3.5 h-3.5 shrink-0 text-[#E5B85C]"
                    aria-hidden="true"
                  />
                  <span>{project.recognition.badge}</span>
                </div>
              ) : null}

              <p className="text-[13px] font-medium text-white/65">
                {project.category}
              </p>

              <h3
                translate="no"
                className="font-display mt-2 text-[34px] sm:text-[42px] xl:text-[46px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white"
              >
                {project.name}
              </h3>

              {project.tagline ? (
                <p
                  className="mt-2.5 text-[15.5px] sm:text-[16.5px] italic font-medium"
                  style={{ color: isTellintern ? "#FFB8B8" : "#B8D8F8" }}
                >
                  &ldquo;{project.tagline}&rdquo;
                </p>
              ) : null}

              <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.72] text-white/80">
                {project.shortDescription}
              </p>

              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                {project.coreFeatures.slice(0, 5).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[14px] leading-[1.55] text-white/86"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0"
                      style={{
                        backgroundColor: isTellintern ? "#D60000" : "#6D9BCA",
                      }}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.techBadges.map((tech) => (
                  <span
                    key={tech}
                    translate="no"
                    className="rounded-md border px-2.5 py-1 font-mono text-[11.5px] font-medium text-white/92"
                    style={{
                      backgroundColor: isTellintern
                        ? "rgba(16, 43, 70, 0.85)"
                        : "rgba(65, 107, 157, 0.2)",
                      borderColor: isTellintern
                        ? "rgba(255, 255, 255, 0.14)"
                        : "rgba(109, 155, 202, 0.3)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticHover>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-semibold text-white transition-[filter] duration-150 hover:brightness-110"
                  style={{ backgroundColor: project.brand.primary }}
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticHover>

              <Link
                href={project.caseStudyPath}
                className="group inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/45 hover:bg-white/[0.12]"
              >
                <span>View Case Study</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT — Clean Side-by-Side Desktop + Mobile Mockup Composition (Zero Overlap, Full-Width Tabs) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              {/* Desktop Browser Frame (9 cols on sm+) */}
              <div className="sm:col-span-9 overflow-hidden rounded-[16px] border border-white/15 bg-[#06111F] shadow-[0_20px_48px_-18px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-black/25 px-3.5 py-2 font-mono text-[10.5px] text-white/60">
                  <span translate="no" className="truncate">
                    {liveDomain}
                  </span>
                  <span className="shrink-0 text-white/45 ml-2">
                    {currentDesktop.title}
                  </span>
                </div>

                <div className="relative w-full aspect-[1024/558] overflow-hidden bg-[#0B1524]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentDesktop.id}
                      src={currentDesktop.src}
                      alt={currentDesktop.alt}
                      width={currentDesktop.width}
                      height={currentDesktop.height}
                      loading="lazy"
                      decoding="async"
                      initial={{ opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-contain bg-[#0B1524]"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile Phone Mockup (3 cols on sm+, cleanly aligned side-by-side) */}
              <div className="hidden sm:block sm:col-span-3">
                <div className="mx-auto w-full max-w-[155px] overflow-hidden rounded-[20px] border-[3px] border-[#0E1B2D] bg-[#091220] shadow-[0_20px_42px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/18">
                  <div className="relative aspect-[472/1024] w-full overflow-hidden bg-white">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentMobile.id}
                        src={currentMobile.src}
                        alt={currentMobile.alt}
                        width={currentMobile.width}
                        height={currentMobile.height}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-Only Handheld Preview Strip */}
            <div className="sm:hidden flex items-center gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-3.5">
              <div className="w-[78px] shrink-0 overflow-hidden rounded-[12px] border-[3px] border-[#0E1B2D] bg-white ring-1 ring-white/15">
                <div className="aspect-[472/1024] w-full">
                  <img
                    src={currentMobile.src}
                    alt={currentMobile.alt}
                    width={currentMobile.width}
                    height={currentMobile.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/55">
                  Mobile view
                </p>
                <p className="font-display mt-0.5 text-[14.5px] font-bold text-white">
                  {currentMobile.title}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.5] text-white/70">
                  {currentMobile.caption}
                </p>
              </div>
            </div>

            {/* Full-Width Unobstructed Tab Switcher */}
            <div className="flex flex-col gap-3">
              <div
                role="tablist"
                aria-label={`${project.name} desktop screenshots`}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/12 pb-2"
              >
                {desktopShots.map((shot, idx) => {
                  const active = idx === activeDesktopIdx;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDesktopIdx(idx)}
                      className="relative pb-2 -mb-[9px] text-[13px] font-medium transition-colors duration-150 cursor-pointer"
                      style={{
                        color: active ? "#FFFFFF" : "rgba(255,255,255,0.58)",
                      }}
                    >
                      {shot.title}
                      {active ? (
                        <motion.span
                          layoutId={`desktop-tab-${project.slug}`}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-x-0 bottom-0 h-[2px]"
                          style={{ backgroundColor: project.brand.primary }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {mobileShots.length > 1 ? (
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px]">
                  <span className="text-white/50">MOBILE:</span>
                  {mobileShots.map((shot, idx) => {
                    const active = idx === activeMobileIdx;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setActiveMobileIdx(idx)}
                        className="relative pb-0.5 transition-colors duration-150 cursor-pointer"
                        style={{
                          color: active ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                        }}
                      >
                        {shot.title.replace("Mobile ", "")}
                        {active ? (
                          <motion.span
                            layoutId={`mobile-tab-${project.slug}`}
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-x-0 bottom-0 h-px bg-white/80"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <AnimatePresence mode="wait">
                <motion.p
                  key={currentDesktop.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-[13.5px] leading-[1.6] text-white/68"
                >
                  {currentDesktop.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0B1322] py-16 lg:py-22 border-t border-[rgba(164,192,230,0.14)]"
    >
      <BlueprintBackdrop showColumns showGrain showCrosshairs />

      <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <FadeInUp>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#78B7FF]">
                <span>06 / FEATURED PROJECTS</span>
                <span className="h-px w-8 bg-[rgba(120,183,255,0.3)]" />
                <span className="text-[#738198]">SELECTED WORK (02)</span>
              </div>
            </FadeInUp>
            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.4vw,3.95rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F4F7FC]">
              <MaskLineReveal delay={0.06}>Turning Ideas Into</MaskLineReveal>
              <MaskLineReveal
                delay={0.14}
                className="italic font-semibold text-[#DCEBFF]"
              >
                Functional Web Applications.
              </MaskLineReveal>
            </h2>
          </div>

          <FadeInUp delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[16px] leading-[1.72] text-[#A4B0C2]">
              Explore two featured projects that demonstrate my interest in web
              development, practical problem-solving, and building useful
              digital products.
            </p>
          </FadeInUp>
        </div>

        {/* ONLY TWO FEATURED PROJECTS */}
        <div className="mt-10 lg:mt-12 flex flex-col gap-8 lg:gap-10">
          <ProjectShowcaseCard project={tellinternProject} />
          <ProjectShowcaseCard project={sigapProject} />
        </div>
      </div>
    </section>
  );
}
