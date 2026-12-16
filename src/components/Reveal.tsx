import { motion } from "motion/react";
import type { ReactNode } from "react";
import { easeOut } from "../lib/motion.ts";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.65, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}
