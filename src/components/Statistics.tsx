"use client";

import React from "react";
import { statistics } from "@/data/portfolio";
import {
  AnimatedCounter,
  AnimatedLine,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

export default function Statistics() {
  return (
    <div className="mt-14 lg:mt-16">
      <AnimatedLine className="h-px w-full bg-[rgba(164,192,230,0.18)]" />
      <StaggerGroup
        stagger={0.08}
        className="py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-0 lg:divide-x lg:divide-[rgba(164,192,230,0.14)]"
      >
        {statistics.map((stat) => (
          <StaggerItem
            key={stat.label}
            className="flex flex-col items-start lg:px-8 first:lg:pl-0 last:lg:pr-0"
          >
            <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#738198] mb-2.5">
              {stat.code}
            </span>
            <AnimatedCounter
              value={stat.value}
              className="font-display tabular-nums text-[48px] sm:text-[60px] lg:text-[68px] xl:text-[74px] font-extrabold leading-none tracking-[-0.045em] text-[#F4F7FC]"
            />
            <span className="mt-2.5 text-[14.5px] sm:text-[15.5px] font-medium text-[#A4B0C2]">
              {stat.label}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <AnimatedLine
        delay={0.16}
        className="h-px w-full bg-[rgba(164,192,230,0.18)]"
      />
    </div>
  );
}
