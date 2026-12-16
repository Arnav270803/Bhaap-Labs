import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { easeOut } from "../lib/motion.ts";

export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const prefersReduce = reduce === true;
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduce) return;
    const controls = animate(0, to, {
      duration: 1.05,
      ease: easeOut,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, prefersReduce, to]);

  const display = prefersReduce ? to : inView ? value : 0;

  return (
    <span className="inline-grid tabular-nums">
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {to}
      </span>
      <span ref={ref} aria-hidden="true" className="col-start-1 row-start-1">
        {display}
      </span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
