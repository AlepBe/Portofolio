"use client";

import React, { useEffect, useId, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectScreenshot } from "@/data/projects";
import { EASE_EDITORIAL, VIEWPORT_CONFIG } from "./MotionPrimitives";

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  accentColor: string;
  surfaceDark: string;
}

export default function ProjectGallery({
  screenshots,
  accentColor,
  surfaceDark,
}: ProjectGalleryProps) {
  const galleryId = useId();
  const [filter, setFilter] = useState<"all" | "desktop" | "mobile">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const desktopShots = screenshots.filter((s) => s.device === "desktop");
  const mobileShots = screenshots.filter((s) => s.device === "mobile");

  const visibleShots =
    filter === "all"
      ? screenshots
      : filter === "desktop"
      ? desktopShots
      : mobileShots;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleShots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleShots.length) % visibleShots.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, visibleShots.length]);

  const activeShot =
    lightboxIndex !== null ? visibleShots[lightboxIndex] : null;

  return (
    <div>
      {/* Animated Sliding Underline Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-3 mb-9">
        <div
          role="tablist"
          aria-label="Filter interface documentation"
          className="flex flex-wrap items-center gap-6"
        >
          {(
            [
              { id: "all", label: `All screens (${screenshots.length})` },
              { id: "desktop", label: `Desktop (${desktopShots.length})` },
              { id: "mobile", label: `Mobile (${mobileShots.length})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className="relative pb-3 -mb-[13px] font-mono text-[12.5px] font-medium tracking-[0.06em] transition-colors duration-150 cursor-pointer"
                style={{
                  color: active ? "#FFFFFF" : "rgba(255,255,255,0.6)",
                }}
              >
                {tab.label}
                {active ? (
                  <motion.span
                    layoutId={`gallery-filter-${galleryId}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px]"
                    style={{ backgroundColor: accentColor }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="text-[13px] text-white/55">
          Select any screen to inspect full resolution
        </p>
      </div>

      {/* Desktop Screenshots Grid */}
      {(filter === "all" || filter === "desktop") && desktopShots.length > 0 ? (
        <div className="mb-12">
          {filter === "all" ? (
            <h3 className="mb-5 font-mono text-[12px] uppercase tracking-[0.14em] text-white/65">
              Desktop interfaces
            </h3>
          ) : null}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {desktopShots.map((shot, idx) => {
              const idxInVisible = visibleShots.findIndex(
                (s) => s.id === shot.id
              );
              return (
                <motion.figure
                  key={shot.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="group overflow-hidden rounded-2xl border border-white/14 transition-[border-color] duration-150 hover:border-white/35"
                  style={{ backgroundColor: surfaceDark }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idxInVisible)}
                    aria-label={`Inspect ${shot.title} full screen`}
                    className="relative block w-full overflow-hidden border-b border-white/10 bg-[#07111F] text-left cursor-zoom-in"
                  >
                    <div className="aspect-[1024/558] w-full overflow-hidden">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white opacity-75 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <figcaption className="p-5">
                    <h4 className="font-display text-[17px] font-bold text-white">
                      {shot.title}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-white/70">
                      {shot.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Mobile Screenshots Grid */}
      {(filter === "all" || filter === "mobile") && mobileShots.length > 0 ? (
        <div>
          {filter === "all" ? (
            <h3 className="mb-5 font-mono text-[12px] uppercase tracking-[0.14em] text-white/65">
              Mobile interfaces
            </h3>
          ) : null}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mobileShots.map((shot, idx) => {
              const idxInVisible = visibleShots.findIndex(
                (s) => s.id === shot.id
              );
              return (
                <motion.figure
                  key={shot.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/14 p-6 transition-[border-color] duration-150 hover:border-white/35"
                  style={{ backgroundColor: surfaceDark }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idxInVisible)}
                    aria-label={`Inspect ${shot.title} full screen`}
                    className="relative mx-auto block w-full max-w-[224px] overflow-hidden rounded-[22px] border-[4px] border-[#0E1B2D] bg-white shadow-[0_20px_40px_-14px_rgba(0,0,0,0.75)] ring-1 ring-white/18 cursor-zoom-in"
                  >
                    <div className="aspect-[472/1024] w-full overflow-hidden">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white opacity-80 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <figcaption className="mt-5 text-center">
                    <h4 className="font-display text-[17px] font-bold text-white">
                      {shot.title}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-white/70">
                      {shot.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeShot && lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040811]/92 p-4 sm:p-8 backdrop-blur-xl overscroll-contain"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="relative flex max-h-[92vh] w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#0A1322] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate font-display text-[16px] font-bold text-white">
                    {activeShot.title}
                  </p>
                  <p className="font-mono tabular-nums text-[12px] text-white/60">
                    {lightboxIndex + 1} / {visibleShots.length}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close full-screen preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors duration-150 hover:bg-white/[0.16] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#060C17] p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot.id}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={activeShot.width}
                    height={activeShot.height}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
                  />
                </AnimatePresence>

                {visibleShots.length > 1 ? (
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleShots.length) %
                            visibleShots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors duration-150 hover:bg-black cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % visibleShots.length
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors duration-150 hover:bg-black cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </motion.button>
                  </>
                ) : null}
              </div>

              <div className="border-t border-white/12 px-5 py-4 text-[14px] leading-[1.6] text-white/75">
                {activeShot.caption}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
