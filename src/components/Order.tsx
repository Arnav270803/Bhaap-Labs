import { site } from "../config.ts";
import { OrderButtons } from "./OrderButtons.tsx";
import { Reveal } from "./Reveal.tsx";

export function Order() {
  return (
    <section id="order" aria-labelledby="order-title" className="scroll-mt-28 py-24 text-center lg:py-40">
      <Reveal>
        <p className="kicker">05 — Order</p>
        <h2 id="order-title" className="order-title mt-5">
          Order a plate.
        </h2>
        <p className="mx-auto mt-6 max-w-[40ch] text-pretty text-soft">
          Cooked to order in a home kitchen in <span className="whitespace-nowrap">{site.place}</span>.
        </p>
        <OrderButtons className="mt-11 sm:justify-center" />
      </Reveal>
    </section>
  );
}
