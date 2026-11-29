"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { DURATION, EASE } from "@/lib/motion";

/** Fades + lifts children into view once. */
export function Reveal({ delay = 0, y = 24, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: DURATION.base, ease: EASE, delay }}
      {...rest}
    />
  );
}
