import { useEffect, useState } from "react";

export function useCondensedHeader(threshold = 20): boolean {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > threshold;
      setCondensed((current) => (current === next ? current : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return condensed;
}
