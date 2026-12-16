import type { ReactNode } from "react";
import { momos, proteinRange } from "../data/menu.ts";
import { cx } from "../lib/cx.ts";
import { CountUp } from "./CountUp.tsx";
import { Reveal } from "./Reveal.tsx";

export function Stats() {
  return (
    <div className="grid border-y border-line md:grid-cols-3">
      <Stat index={0} label="Momos on the index" delay={0}>
        <CountUp to={momos.length} />
      </Stat>
      <Stat index={1} label="Protein per plate of six" delay={0.08}>
        <CountUp to={proteinRange.min} />
        <span aria-hidden="true">–</span>
        <span className="sr-only"> to </span>
        <CountUp to={proteinRange.max} /> g
      </Stat>
      <Stat index={2} label="Deep-fried, ever" delay={0.16}>
        0
      </Stat>
    </div>
  );
}

function Stat({
  index,
  label,
  delay,
  children,
}: {
  index: number;
  label: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className={cx(
        "py-6 md:py-8",
        index > 0 && "md:pl-8",
        index < 2 && "border-b border-line md:border-r md:border-b-0 md:pr-8",
      )}
    >
      <p className="font-serif text-[2.75rem] leading-none font-medium tabular-nums">{children}</p>
      <p className="kicker mt-2">{label}</p>
    </Reveal>
  );
}
