import { useEffect, useRef, useState } from "react";

interface Options {
  /** Stop observing after the first time it enters the viewport. */
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Generic IntersectionObserver hook. Returns a ref to attach and a boolean
 * for whether the element is currently in view. Used for scroll reveals and
 * for pausing the WebGL hero when it scrolls off-screen.
 */
export function useInView<T extends HTMLElement>({
  once = true,
  threshold = 0.18,
  rootMargin = "0px 0px -8% 0px",
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}
