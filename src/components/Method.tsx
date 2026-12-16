import { motion } from "motion/react";
import { methodImage } from "../data/media.ts";
import { processSteps } from "../data/menu.ts";
import { easeOut } from "../lib/motion.ts";
import { ThemePhoto } from "./ThemePhoto.tsx";

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.04 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export function Method() {
  return (
    <section id="method" aria-labelledby="method-title" className="scroll-mt-28 pt-20 lg:pt-32">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
        <div className="media-frame relative aspect-square bg-well">
          <ThemePhoto
            light={methodImage.light}
            dark={methodImage.dark}
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="absolute inset-0 h-full w-full"
            imgClassName="method-img"
          />
        </div>

        <div>
          <p className="kicker">03 — Method</p>
          <h2 id="method-title" className="section-title">
            How we steam
          </h2>
          <motion.ol
            className="mt-10"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            variants={listVariants}
          >
            {processSteps.map((step) => (
              <motion.li
                key={step.id}
                variants={stepVariants}
                className="grid grid-cols-[52px_1fr] gap-2 border-t border-line py-7 last:border-b lg:grid-cols-[72px_1fr]"
              >
                <span className="kicker text-accent">{step.index}</span>
                <div>
                  <h3 className="step-title">{step.name}</h3>
                  <p className="mt-2 max-w-[440px] text-soft">{step.detail}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
