import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import {
  dietFilters,
  momos,
  otherItems,
  plateEstimateNote,
  specimenTitle,
  type DietFilter,
  type OtherItem,
} from "../data/menu.ts";
import { dietLabel, formatIndex, formatInr, proteinLabel } from "../lib/format.ts";
import { cx } from "../lib/cx.ts";
import { easeOut } from "../lib/motion.ts";
import { Reveal } from "./Reveal.tsx";
import { ThemePhoto } from "./ThemePhoto.tsx";

export function MenuSection() {
  const [filter, setFilter] = useState<DietFilter>("all");
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shown = momos.filter((item) => filter === "all" || item.diet === filter);
  const extras = otherItems.filter((item) => filter === "all" || item.diet === filter);
  const filterLabel = dietFilters.find((item) => item.id === filter)?.label ?? "All";

  function onFilterKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = dietFilters.findIndex((item) => item.id === filter);
    let next = current;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (current + 1) % dietFilters.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (current - 1 + dietFilters.length) % dietFilters.length;
    } else {
      return;
    }
    event.preventDefault();
    const choice = dietFilters[next];
    if (!choice) return;
    setFilter(choice.id);
    buttonRefs.current[next]?.focus();
  }

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-28 pt-20 lg:pt-32">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <p className="kicker">02 — The index</p>
          <h2 id="menu-title" className="section-title">
            {specimenTitle()}
          </h2>
        </Reveal>

        <div
          role="radiogroup"
          aria-label="Filter plates by diet"
          aria-describedby="diet-filter-hint"
          aria-controls="specimen-grid"
          className="flex flex-wrap gap-1"
          onKeyDown={onFilterKeyDown}
        >
          <p id="diet-filter-hint" className="sr-only">
            Veg is dairy vegetarian. Vegan is dairy-free. Every plate on this menu is vegetarian.
          </p>
          {dietFilters.map((item, index) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setFilter(item.id)}
                className={cx(
                  "relative min-h-11 px-3 py-2 font-mono text-[11px] tracking-[0.14em] uppercase",
                  selected ? "text-ink" : "text-mute hover:text-ink",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="diet-filter"
                    className="absolute inset-0 border border-ink"
                    transition={{ duration: 0.32, ease: easeOut }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {filterLabel === "All" ? "plates" : `${filterLabel.toLowerCase()} plates`}.
      </p>

      <motion.ul id="specimen-grid" layout className="mt-12 grid grid-cols-2 gap-x-3.5 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-[22px] lg:gap-y-12">
        <AnimatePresence mode="popLayout">
          {shown.map((item, index) => (
            <motion.li
              layout
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -24px 0px" }}
              exit={{ opacity: 0 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.45, ease: easeOut, delay: Math.min(index, 7) * 0.035 }}
              className="group"
            >
              <article>
                <div className="media-frame relative aspect-square bg-well">
                  <ThemePhoto
                    light={item.image.light}
                    dark={item.image.dark}
                    sizes="(min-width: 1024px) 22vw, 46vw"
                    className="absolute inset-0 h-full w-full"
                    imgClassName="plate-img"
                  />
                </div>
                <p className="kicker mt-4 flex items-baseline justify-between gap-3 text-[10px]">
                  <span>{formatIndex(item.index)}</span>
                  <span>{dietLabel(item.diet)}</span>
                </p>
                <h3 className="mt-2 font-serif text-[1.15rem] leading-snug font-medium text-balance lg:text-[1.2rem]">
                  {item.name}
                </h3>
                {item.finish === "Steamed" ? null : (
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                    {item.finish}
                  </p>
                )}
                <p className="sr-only">
                  {item.description}. {item.wrapper} wrapper. {item.finish}.
                </p>
                <p className="meta mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-line pt-2.5 text-ink">
                  <span className="whitespace-nowrap">{proteinLabel(item.nutrition.proteinG)}</span>
                  <span className="whitespace-nowrap">{formatInr(item.priceInr)}</span>
                </p>
                {item.nutrition.fatG !== undefined && item.nutrition.kcal !== undefined ? (
                  <p className="meta mt-1.5 text-mute">
                    {item.nutrition.fatG} g fat · {item.nutrition.kcal} kcal
                  </p>
                ) : null}
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className="meta mt-10 max-w-[68ch] text-[12px] leading-relaxed text-mute">{plateEstimateNote}</p>

      <Also items={extras} />
    </section>
  );
}

function Also({ items }: { items: readonly OtherItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="font-serif text-[2rem] leading-none font-medium">Also from the kitchen</h3>
      <ul className="mt-6">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 border-t border-line py-5 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="kicker">{dietLabel(item.diet)}</p>
              <h4 className="mt-2 font-serif text-[1.75rem] leading-none font-medium">{item.name}</h4>
              <p className="mt-2 max-w-[46ch] text-soft">{item.description}</p>
            </div>
            <p className="meta text-ink">
              {item.nutrition ? <span>{proteinLabel(item.nutrition.proteinG)} · </span> : null}
              {formatInr(item.priceInr)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
