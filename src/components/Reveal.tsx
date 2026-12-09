"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in milliseconds, for blocks that enter together. */
  delay?: number;
};

/**
 * Fades a block up once it scrolls into view.
 *
 * Rise uses a critically damped spring (no overshoot: nothing was thrown,
 * so nothing should bounce); opacity uses a short ease-out so the text is
 * readable before the movement settles. Only transform and opacity animate,
 * so it stays on the compositor. Reduced motion is handled globally by
 * <MotionProvider>: the rise is dropped and only the fade remains.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const seconds = delay / 1000;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{
        y: { type: "spring", bounce: 0, duration: 0.8, delay: seconds },
        opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: seconds },
      }}
    >
      {children}
    </motion.div>
  );
}
