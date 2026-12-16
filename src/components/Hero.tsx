import { motion } from "motion/react";
import { site } from "../config.ts";
import { heroImage } from "../data/media.ts";
import { heroLede } from "../data/menu.ts";
import { easeOut } from "../lib/motion.ts";
import { OrderButtons } from "./OrderButtons.tsx";
import { Steam } from "./Steam.tsx";
import { ThemePhoto } from "./ThemePhoto.tsx";

export function Hero() {
  return (
    <section
      className="grid items-end gap-10 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[72px] lg:pt-24 lg:pb-28"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        <p className="kicker">No. 001 — Steamed in {site.place}</p>
        <h1 id="hero-title" className="hero-title mt-7">
          Steam,
          <br />
          measured.
        </h1>
        <p className="mt-8 max-w-[420px] text-lg leading-relaxed text-body">{heroLede()}</p>
        <OrderButtons className="mt-11" />
      </motion.div>

      <figure>
        <div className="media-frame relative aspect-[4/5] bg-well">
          <ThemePhoto
            light={heroImage.light}
            dark={heroImage.dark}
            sizes="(min-width: 1024px) 46vw, 92vw"
            priority
            className="absolute inset-0 h-full w-full"
            lightImgClassName="hero-img-light"
            darkImgClassName="hero-img-dark"
          />
          <Steam />
        </div>
        <figcaption className="kicker mt-3.5">Fig. 1 — The morning batch</figcaption>
      </figure>
    </section>
  );
}
