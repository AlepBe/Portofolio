"use client";

import React, { useEffect, useRef } from "react";

/**
 * Hairline architectural scroll progress indicator anchored at the top edge.
 * Uses compositor-only transform: scaleX() and zero React re-renders.
 */
export function ScrollProgressIndicator() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#2463EB] via-[#78B7FF] to-[#2463EB]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * Tasteful IntersectionObserver reveal container with zero React state re-renders.
 * Under prefers-reduced-motion, CSS immediately renders .reveal-block at full opacity.
 */
export function ScrollReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.visible = "true";
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-visible="false" className={`reveal-block ${className}`}>
      {children}
    </div>
  );
}

/**
 * Subtle blueprint crosshair + 12-column structural grid backdrop.
 * Low contrast (4–6% opacity) so text readability is never compromised.
 */
export function BlueprintBackdrop({
  showColumns = true,
  showGrain = true,
  showCrosshairs = true,
}: {
  showColumns?: boolean;
  showGrain?: boolean;
  showCrosshairs?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-blueprint-dots mask-radial-fade opacity-90" />

      {showColumns ? (
        <div className="mx-auto hidden h-full max-w-[1340px] px-6 md:px-10 xl:px-[50px] lg:grid lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-full border-r border-[rgba(164,192,230,0.038)] first:border-l"
            />
          ))}
        </div>
      ) : null}

      {showCrosshairs ? (
        <>
          <span className="hidden lg:block absolute left-8 top-8 font-mono text-[11px] text-[#78B7FF]/25 select-none">
            +
          </span>
          <span className="hidden lg:block absolute right-8 top-8 font-mono text-[11px] text-[#78B7FF]/25 select-none">
            +
          </span>
          <span className="hidden lg:block absolute left-8 bottom-8 font-mono text-[11px] text-[#78B7FF]/25 select-none">
            +
          </span>
          <span className="hidden lg:block absolute right-8 bottom-8 font-mono text-[11px] text-[#78B7FF]/25 select-none">
            +
          </span>
        </>
      ) : null}

      {showGrain ? (
        <div className="absolute inset-0 bg-grain-overlay opacity-80" />
      ) : null}
    </div>
  );
}

/**
 * Pointer-responsive blueprint ambient light, shifting watermark, and live coordinate readout.
 * Uses direct DOM ref mutations inside requestAnimationFrame (zero React re-renders).
 */
export function HeroBlueprintCursorLayer() {
  const glowRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !fine.matches) return;

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        const nx = (e.clientX / vw - 0.5) * 2;
        const ny = (e.clientY / vh - 0.5) * 2;

        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${nx * 18}px, ${ny * 14}px, 0)`;
        }
        if (watermarkRef.current) {
          watermarkRef.current.style.transform = `translate3d(${nx * -14}px, 0, 0)`;
        }
        if (coordRef.current) {
          coordRef.current.textContent = `XY:${String(Math.round(e.clientX)).padStart(4, "0")},${String(Math.round(e.clientY)).padStart(4, "0")}`;
        }
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <>
      {/* Subtle pointer-responsive radial ambient light behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          ref={glowRef}
          className="h-[560px] w-[520px] lg:h-[680px] lg:w-[640px] rounded-full bg-[radial-gradient(circle,rgba(36,99,235,0.24)_0%,rgba(16,29,48,0.16)_46%,rgba(8,13,24,0)_74%)] blur-2xl transition-transform duration-300 ease-out"
        />
      </div>

      {/* Slightly shifting oversized editorial watermark behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] lg:top-[28%] flex justify-center overflow-hidden select-none"
      >
        <span
          ref={watermarkRef}
          className="font-display whitespace-nowrap text-[14vw] lg:text-[156px] xl:text-[190px] font-extrabold uppercase leading-none tracking-[-0.045em] text-[#F4F7FC]/[0.036] transition-transform duration-300 ease-out"
        >
          WEB DEVELOPER
        </span>
      </div>

      {/* Subtle blueprint live coordinate readout on xl screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex items-center gap-3 absolute left-[50px] top-5 font-mono text-[10.5px] tracking-[0.14em] text-[#738198]/75 select-none"
      >
        <span>GRID.12COL</span>
        <span className="h-px w-5 bg-[rgba(164,192,230,0.22)]" />
        <span ref={coordRef} className="tabular-nums">
          XY:0720,0450
        </span>
      </div>
    </>
  );
}
