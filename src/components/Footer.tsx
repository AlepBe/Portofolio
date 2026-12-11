"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  footerColumns,
  personalIdentity,
  socialLinks,
} from "@/data/portfolio";
import { SocialBrandIcon } from "./SocialIcons";
import { BlueprintBackdrop } from "./BlueprintMotion";
import {
  EASE_EDITORIAL,
  StaggerGroup,
  StaggerItem,
  VIEWPORT_CONFIG,
} from "./MotionPrimitives";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050911] border-t border-[rgba(164,192,230,0.14)] pt-16 lg:pt-20">
      <BlueprintBackdrop showColumns showGrain showCrosshairs />

      <div className="relative z-10 mx-auto max-w-[1340px] px-6 md:px-10 xl:px-[50px]">
        {/* Four Columns */}
        <StaggerGroup
          stagger={0.07}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 lg:pb-16"
        >
          {/* COLUMN 01 — LET'S CONNECT */}
          <StaggerItem className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78B7FF]">
              Let&apos;s Connect
            </p>
            <h3
              translate="no"
              className="font-display mt-3.5 text-[26px] font-extrabold tracking-[-0.03em] text-[#F4F7FC]"
            >
              {personalIdentity.displayName}
            </h3>
            <p className="mt-1.5 text-[14.5px] text-[#738198]">
              {personalIdentity.status}, {personalIdentity.university}
            </p>

            <a
              href={`mailto:${personalIdentity.email}`}
              translate="no"
              className="link-editorial mt-4 inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#F4F7FC] transition-colors duration-150 hover:text-[#78B7FF]"
            >
              <span>{personalIdentity.email}</span>
              <ArrowUpRight className="w-4 h-4 text-[#78B7FF]" aria-hidden="true" />
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC]"
                >
                  <SocialBrandIcon name={social.name} className="w-4 h-4" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* COLUMN 02 — NAVIGATION */}
          <StaggerItem className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78B7FF]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerColumns.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-editorial inline-block text-[14.5px] text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* COLUMN 03 — TECHNOLOGIES */}
          <StaggerItem className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78B7FF]">
              Technologies
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerColumns.technologies.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-editorial inline-block text-[14.5px] text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* COLUMN 04 — PROJECTS */}
          <StaggerItem className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78B7FF]">
              Projects
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerColumns.projects.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-editorial inline-flex items-center gap-1.5 text-[14.5px] text-[#A4B0C2] transition-colors duration-150 hover:text-[#F4F7FC]"
                  >
                    <span
                      translate={
                        item.href.startsWith("/projects") ? "no" : undefined
                      }
                    >
                      {item.label}
                    </span>
                    {item.href.startsWith("/projects") ? (
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#78B7FF]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGroup>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[rgba(164,192,230,0.12)] py-6 text-[13.5px] text-[#738198]">
          <p>© 2026 Alif Salsabil Salam. All Rights Reserved.</p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#A4B0C2]/70">
            {personalIdentity.tagline}
          </p>
        </div>
      </div>

      {/* Dramatic Oversized Decorative Footer Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full overflow-hidden pt-1 -mb-[2.8vw] lg:-mb-[34px] text-center"
      >
        <motion.p
          translate="no"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          className="font-display whitespace-nowrap text-[8.4vw] xl:text-[126px] font-extrabold uppercase leading-[0.84] tracking-[-0.045em] text-[#F4F7FC]/[0.055]"
        >
          {personalIdentity.fullName}
        </motion.p>
      </div>
    </footer>
  );
}
