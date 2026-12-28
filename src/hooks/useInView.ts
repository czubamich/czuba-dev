import { useEffect, useState, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * `visible` follows the element in and out of the viewport.
 * `seen` turns true once and stays true; with reduced motion it is true from the start.
 */
export function useInView(ref: RefObject<Element | null>, threshold = 0.25) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setVisible(entry.isIntersecting);
        if (entry.intersectionRatio >= threshold) setSeen(true);
      },
      { threshold: [0, threshold] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return { visible, seen: seen || reducedMotion };
}
