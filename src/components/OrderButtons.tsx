import { orderLinks } from "../config.ts";
import { cx } from "../lib/cx.ts";

export function OrderButtons({ className }: { className?: string }) {
  return (
    <div className={cx("flex flex-col gap-3.5 sm:flex-row", className)}>
      <a className="btn btn-fill" href={orderLinks.swiggy} target="_blank" rel="noreferrer noopener">
        Order on Swiggy
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a className="btn btn-ghost" href={orderLinks.zomato} target="_blank" rel="noreferrer noopener">
        Order on Zomato
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
