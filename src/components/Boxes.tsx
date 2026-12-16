import { motion } from "motion/react";
import { boxImage, dipsImage } from "../data/media.ts";
import { boxEstimateNote, boxes, dips } from "../data/menu.ts";
import { formatInr, proteinLabel } from "../lib/format.ts";
import { easeOut } from "../lib/motion.ts";
import { Reveal } from "./Reveal.tsx";
import { ThemePhoto } from "./ThemePhoto.tsx";

export function Boxes() {
  return (
    <section id="boxes" aria-labelledby="boxes-title" className="scroll-mt-28 pt-20 lg:pt-32">
      <Reveal>
        <p className="kicker">04 — Boxes &amp; dips</p>
        <h2 id="boxes-title" className="section-title">
          For a fuller table
        </h2>
      </Reveal>

      <div className="media-frame relative mt-12 aspect-[16/10] bg-well lg:mt-14">
        <ThemePhoto
          light={boxImage.light}
          dark={boxImage.dark}
          sizes="(min-width: 1280px) 1100px, 92vw"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-10 lg:mt-14">
        {boxes.map((box, index) => (
          <motion.li
            key={box.id}
            className="flex h-full flex-col border-t border-ink pt-5"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.6, ease: easeOut, delay: index * 0.08 }}
          >
            <p className="kicker">Box</p>
            <h3 className="mt-2.5 font-serif text-[1.75rem] leading-none font-medium">{box.name}</h3>
            <p className="mt-3 flex-1 text-soft">{box.description}</p>
            <p className="meta mt-5 flex items-baseline justify-between gap-4 text-ink">
              <span>{proteinLabel(box.nutrition.proteinG)}</span>
              <span>{formatInr(box.priceInr)}</span>
            </p>
          </motion.li>
        ))}
      </ul>

      <div className="media-frame relative mt-16 aspect-video bg-well lg:mt-20">
        <ThemePhoto
          light={dipsImage}
          sizes="(min-width: 1280px) 1100px, 92vw"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-[22px]">
        {dips.map((dip, index) => (
          <li key={dip.id}>
            <p className="kicker text-accent">Dip {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-serif text-[1.3125rem] leading-snug font-medium">{dip.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-mute">{dip.description}</p>
          </li>
        ))}
      </ul>

      <p className="meta mt-10 max-w-[68ch] text-[12px] leading-relaxed text-mute">{boxEstimateNote}</p>
    </section>
  );
}
