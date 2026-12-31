"use client";

import type { PointerEvent } from "react";
import { motion, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";

const NAME = "Peter Essibu";

/** The organiser's lid hues, deepened by day and brightened at night so they read on the footer. */
const lidHues =
  "[--l:58%] [--c:0.16] dark:[--l:84%] dark:[--c:0.13] bg-[linear-gradient(90deg,oklch(from_var(--p-mon)_var(--l)_var(--c)_h),oklch(from_var(--p-tue)_var(--l)_var(--c)_h),oklch(from_var(--p-wed)_var(--l)_var(--c)_h),oklch(from_var(--p-thu)_var(--l)_var(--c)_h),oklch(from_var(--p-fri)_var(--l)_var(--c)_h),oklch(from_var(--p-sat)_var(--l)_var(--c)_h),oklch(from_var(--p-sun)_var(--l)_var(--c)_h))]";

/** The name, unlit until a pointer passes: a light follows it and a softer one trails behind. */
export default function FooterName() {
  const still = useReducedMotion();
  const x = useSpring(0, { stiffness: 500, damping: 45 });
  const y = useSpring(0, { stiffness: 500, damping: 45 });
  const trailX = useSpring(0, { stiffness: 55, damping: 18 });
  const trailY = useSpring(0, { stiffness: 55, damping: 18 });
  const mask = useMotionTemplate`radial-gradient(circle 13cqw at ${x}px ${y}px, #000 25%, transparent), radial-gradient(circle 18cqw at ${trailX}px ${trailY}px, rgb(0 0 0 / 0.65), transparent)`;

  function follow(event: PointerEvent<HTMLDivElement>, jump: boolean) {
    const box = event.currentTarget.getBoundingClientRect();
    const left = event.clientX - box.left;
    const top = event.clientY - box.top;
    for (const value of [x, trailX]) if (jump) value.jump(left); else value.set(left);
    for (const value of [y, trailY]) if (jump) value.jump(top); else value.set(top);
  }

  return (
    <div className="@container mt-10 w-full">
      {/* Leading equals ascent minus descent, which seats the baseline on the footer's bottom edge. */}
      <div
        className="group relative cursor-default whitespace-nowrap pt-[3cqw] text-center font-(family-name:--font-display) text-[17cqw] leading-[0.73] font-bold tracking-[-0.03em] select-none"
        onPointerEnter={(event) => follow(event, true)}
        onPointerMove={(event) => follow(event, Boolean(still))}
      >
        <p className="max-w-none text-primary/20">{NAME}</p>
        <motion.span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-clip-text pt-[inherit] text-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:duration-150 ${lidHues}`}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          {NAME}
        </motion.span>
      </div>
    </div>
  );
}
