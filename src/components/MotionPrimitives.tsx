"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0 as const,
};

/**
 * Bulletproof viewport visibility hook:
 * - Triggers via IntersectionObserver (threshold: 0)
 * - Immediately triggers if element is already in or above the viewport on mount/scroll
 * - Guarantees NO heading or section can ever remain stuck invisible.
 */
function useReliableInView(
  ref: React.RefObject<HTMLElement | null>,
  immediate = false
): boolean {
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) return;
    const node = ref.current;
    if (!node) return;

    const revealIfInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "60px 0px 60px 0px" }
    );

    observer.observe(node);

    const onScroll = () => {
      if (revealIfInOrAboveViewport()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [immediate, ref, visible]);

  return visible;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
    >
      {children}
    </MotionConfig>
  );
}

export function FadeInUp({
  children,
  delay = 0,
  y = 18,
  duration = 0.56,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableInView(ref);

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Editorial smooth heading line reveal.
 * Never clips italic overhangs and never gets trapped invisible by overflow-hidden.
 */
export function MaskLineReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const visible = useReliableInView(outerRef, immediate);

  return (
    <span ref={outerRef} className="block">
      <motion.span
        initial={{ y: 22, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: 22, opacity: 0 }}
        transition={{ duration: 0.64, delay, ease: EASE_EDITORIAL }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StaggerGroup({
  children,
  stagger = 0.07,
  delayChildren = 0.04,
  className = "",
}: {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableInView(ref);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  y = 16,
  className = "",
}: {
  children: React.ReactNode;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.56, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedLine({
  direction = "horizontal",
  delay = 0.06,
  className = "",
}: {
  direction?: "horizontal" | "vertical";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableInView(ref);
  const isHorizontal = direction === "horizontal";

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={isHorizontal ? { scaleX: 0 } : { scaleY: 0 }}
      animate={
        visible
          ? isHorizontal
            ? { scaleX: 1 }
            : { scaleY: 1 }
          : isHorizontal
          ? { scaleX: 0 }
          : { scaleY: 0 }
      }
      transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: isHorizontal ? "left center" : "top center" }}
      className={className}
    />
  );
}

export function AnimatedCounter({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useReliableInView(ref);

  useEffect(() => {
    const node = ref.current;
    if (!node || !visible) return;

    const isNumeric = /^\d+$/.test(value);
    if (!isNumeric) {
      node.textContent = value;
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      node.textContent = value;
      return;
    }

    const target = parseInt(value, 10);
    const padLength = value.length;
    const startValue = target > 100 ? target - 25 : 0;

    const controls = animate(startValue, target, {
      duration: target > 100 ? 1.0 : 0.85,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        node.textContent =
          padLength === 2 && rounded < 10 ? `0${rounded}` : String(rounded);
      },
    });

    return () => controls.stop();
  }, [visible, value]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
      className={className}
    >
      {value}
    </motion.span>
  );
}

export function MagneticHover({
  children,
  strength = 0.16,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
