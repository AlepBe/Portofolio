"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navigationLinks, personalIdentity } from "@/data/portfolio";
import { EASE_EDITORIAL } from "./MotionPrimitives";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const resolveHref = (href: string) => {
    if (isHome) return href;
    return `/${href}`;
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "bg-[#080D18]/92 backdrop-blur-xl border-[rgba(164,192,230,0.16)]"
          : "bg-[#080D18]/84 backdrop-blur-md border-[rgba(164,192,230,0.1)]"
      }`}
    >
      <div className="mx-auto flex h-[82px] lg:h-[105px] max-w-[1340px] items-center justify-between gap-4 px-6 md:px-10 xl:px-[50px]">
        {/* Left Wordmark — Bricolage Grotesque */}
        <Link
          href="/"
          translate="no"
          className="font-display text-[17px] sm:text-[21px] lg:text-[21px] xl:text-[26px] font-extrabold tracking-[-0.03em] text-[#F4F7FC] transition-colors duration-150 hover:text-[#78B7FF] whitespace-nowrap rounded-sm"
          aria-label="Alif Salsabil Salam Home"
        >
          {personalIdentity.fullName}
        </Link>

        {/* Center Navigation Links — IBM Plex Sans + Editorial Underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.label}
              href={resolveHref(item.href)}
              className="link-editorial py-1 text-[14.5px] xl:text-[15.5px] font-medium text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC] whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href={resolveHref("#contact")}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(164,192,230,0.22)] bg-[#101D30] px-5 xl:px-6 py-2.5 xl:py-3 text-[14px] xl:text-[15px] font-medium text-[#F4F7FC] transition-[border-color,background-color] duration-150 hover:border-[#78B7FF]/55 hover:bg-[#192B42]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 text-[#78B7FF]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Trigger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[rgba(164,192,230,0.18)] bg-[#101D30] p-2.5 text-[#F4F7FC] transition-colors duration-150 hover:border-[#78B7FF]/50 hover:bg-[#14243A]"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </motion.button>
      </div>

      {/* Animated Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden border-t border-[rgba(164,192,230,0.14)] bg-[#080D18]/98 backdrop-blur-xl overscroll-contain"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-[1340px] flex-col gap-1 px-6 py-6"
            >
              {navigationLinks.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.04,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <Link
                    href={resolveHref(item.href)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg px-4 py-3 text-[16px] font-medium text-[#A4B0C2] transition-colors duration-150 hover:bg-[#101D30] hover:text-[#F4F7FC]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#738198]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-[rgba(164,192,230,0.12)]">
                <Link
                  href={resolveHref("#contact")}
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary-gradient flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-[#F4F7FC]"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
