import { motion, useReducedMotion } from "motion/react";

const puffs = [
  { left: "32%", delay: 0.2, duration: 7.4, height: "7rem" },
  { left: "48%", delay: 2.6, duration: 8.8, height: "8.5rem" },
  { left: "61%", delay: 1.3, duration: 9.6, height: "6.25rem" },
] as const;

/** Soft vapor above the plate. The photographs already carry their own steam. */
export function Steam() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="steam pointer-events-none absolute inset-x-[14%] top-0 h-[36%] overflow-hidden" aria-hidden="true">
      {puffs.map((puff) => (
        <motion.span
          key={puff.left}
          className="absolute bottom-0 w-10 rounded-full bg-white/80 blur-2xl"
          style={{ left: puff.left, height: puff.height }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.42, 0], y: [18, -64, -120] }}
          transition={{
            duration: puff.duration,
            delay: puff.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
