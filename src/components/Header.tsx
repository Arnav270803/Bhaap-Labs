import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "../config.ts";
import { useActiveSection } from "../hooks/useActiveSection.ts";
import { useCondensedHeader } from "../hooks/useCondensedHeader.ts";
import { cx } from "../lib/cx.ts";
import { easeOut } from "../lib/motion.ts";
import { navLinks, sectionIds } from "../nav.ts";
import { useThemeContext } from "../theme-context.ts";

export function Header() {
  const { theme, toggle } = useThemeContext();
  const condensed = useCondensedHeader();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className="site-header sticky top-0 z-30 border-b border-line bg-paper"
      data-condensed={condensed ? "true" : "false"}
    >
      <div className="flex h-full items-center justify-between gap-4">
        <a
          href="#top"
          className={cx(
            "inline-flex items-baseline gap-3 font-serif font-medium tracking-[0.01em] whitespace-nowrap",
            condensed ? "text-[1.125rem] lg:text-[1.25rem]" : "text-[1.25rem] lg:text-2xl",
          )}
        >
          {site.name}
          <span
            lang="hi"
            className={cx(
              "font-devanagari text-accent",
              condensed ? "text-[1rem] lg:text-[1.125rem]" : "text-[1.125rem] lg:text-[1.35rem]",
            )}
          >
            {site.mark}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex xl:gap-11" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={cx("kicker py-2", active === link.id ? "text-accent" : "text-ink")}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            ref={menuButtonRef}
            type="button"
            className="kicker min-h-11 px-1 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <button
            type="button"
            className="kicker min-h-11 px-1 text-ink"
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggle}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <a href="#order" className="kicker hidden border-b border-ink pb-0.5 text-ink sm:inline">
            Order now
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Sections"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: easeOut }}
            className="absolute inset-x-0 top-full z-40 border-b border-line bg-paper px-1 py-2 lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={close}
                aria-current={active === link.id ? "true" : undefined}
                className={cx("kicker block py-3", active === link.id ? "text-accent" : "text-ink")}
              >
                {link.label}
              </a>
            ))}
            <a href="#order" onClick={close} className="kicker block py-3 text-ink sm:hidden">
              Order now
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
