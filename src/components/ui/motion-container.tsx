"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionContainerProps = {
  children: ReactNode;
  className?: string;
};

export function MotionContainer({ children, className }: MotionContainerProps) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
