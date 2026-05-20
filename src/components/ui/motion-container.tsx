"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { pageTransition } from "@/lib/motion/presets";

type MotionContainerProps = {
  children: ReactNode;
  className?: string;
};

export function MotionContainer({ children, className }: MotionContainerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={pageTransition}
    >
      {children}
    </motion.div>
  );
}
