import { useEffect, useState, type RefObject } from 'react';

/** Index of the last child whose top is above a line placed `line` percent down the viewport. */
export function useActiveChild(ref: RefObject<Element | null>, line: number): number {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const children = Array.from(ref.current?.children ?? []);
    const reached = new Set<number>();
    // The root reaches far above the viewport, so jumping past a child still counts it as reached.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = children.indexOf(entry.target);
          if (entry.isIntersecting) reached.add(index);
          else reached.delete(index);
        }
        setActive(Math.max(0, ...reached));
      },
      { rootMargin: `100000px 0px -${100 - line}% 0px` },
    );
    children.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [ref, line]);

  return active;
}
