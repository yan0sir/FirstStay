"use client";

import { motion, useReducedMotion } from "motion/react";
import { StaySlip } from "./stay-slip";

/** The reservation slip on the hero, straddling the foot of the spread. */
export function BookingBar({ delay = 0.7 }: { delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className="container-x pb-6"
    >
      <StaySlip />
    </motion.div>
  );
}
