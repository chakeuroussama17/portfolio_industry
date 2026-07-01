import { type ElementType, type ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface Props {
  children: ReactNode;
  /** Stagger delay in ms, applied via inline transition-delay. */
  delay?: number;
  as?: ElementType;
  className?: string;
  id?: string;
}

/**
 * Wraps content in a scroll-triggered reveal. Pure CSS transition driven by
 * an IntersectionObserver — no animation library. Respects reduced-motion
 * via the `.reveal` rules in index.css.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  id,
}: Props) {
  const { ref, inView } = useInView<HTMLElement>({ once: true });

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${inView ? "is-in" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
