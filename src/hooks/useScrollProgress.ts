import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Reports 0–1 while the top of the element travels from 95% to 33% of the viewport height.
 * The callback writes to the DOM directly, so scrolling does not re-render React.
 */
export function useScrollProgress(ref: RefObject<Element | null>, onProgress: (progress: number) => void) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reducedMotion) {
      onProgress(1);
      return;
    }

    let frame = 0;
    const measure = () => {
      frame = 0;
      const height = window.innerHeight;
      const travelled = (height * 0.95 - element.getBoundingClientRect().top) / (height * 0.62);
      onProgress(Math.min(1, Math.max(0, travelled)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(measure);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) window.addEventListener('scroll', schedule, { passive: true });
      else window.removeEventListener('scroll', schedule);
      schedule();
    });

    measure();
    observer.observe(element);
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref, onProgress, reducedMotion]);
}
