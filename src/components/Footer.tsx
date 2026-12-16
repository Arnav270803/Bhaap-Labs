import { site } from "../config.ts";

export function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-baseline sm:justify-between">
      <p className="kicker max-w-[46ch] normal-case tracking-[0.08em]">
        <span className="uppercase tracking-[0.14em]">{site.name}</span>
        {" · "}
        <span lang="hi" className="font-devanagari tracking-normal text-accent">
          {site.mark}
        </span>
        {" — Home kitchen, "}
        {site.place}
      </p>
      <p className="kicker">© {site.year}</p>
    </footer>
  );
}
