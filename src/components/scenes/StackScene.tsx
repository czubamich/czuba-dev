import { useCallback, useRef, type CSSProperties, type ReactNode } from 'react';
import type { StackGroup } from '../../data/stack';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { Accent, Box, Cylinder, IsoScene } from '../iso/Iso';
import styles from './StackScene.module.css';

const SCALE = 34;
/** Five rows of 150 units, so every layer lines up with its row in the list. */
const VIEW_BOX = '-200 -75 500 750';
const SLAB = 0.3;

const times = (count: number, render: (i: number) => ReactNode) => Array.from({ length: count }, (_, i) => render(i));

const PARTS: Record<StackGroup, ReactNode> = {
  frontend: times(3, (i) => <Box key={i} at={[0.8 + i * 2.4, 2.6, SLAB]} size={[1.8, 0.25, 1.2]} />),
  backend: (
    <Accent>
      {times(3, (i) => <Box key={i} at={[0.8 + i * 2.4, 1.6, SLAB]} size={[1.5, 2.6, 1.1]} floors={3} />)}
    </Accent>
  ),
  ai: (
    <>
      <Box at={[2.4, 1.4, SLAB]} size={[3.2, 3.2, 0.5]} />
      <Box at={[3, 2, SLAB + 0.5]} size={[2, 2, 0.7]} />
    </>
  ),
  data: times(3, (i) => <Cylinder key={i} at={[1.7 + i * 2.3, 3, SLAB]} radius={0.8} height={1} floors={2} />),
  cloud: times(12, (i) => (
    <Box key={i} at={[0.6 + Math.floor(i / 3) * 1.8, 0.6 + (i % 3) * 1.75, SLAB]} size={[1.3, 1.2, 0.5]} />
  )),
};

type Props = {
  /** Top to bottom. */
  layers: readonly StackGroup[];
  active: StackGroup | null;
  onActivate: (layer: StackGroup | null) => void;
};

export default function StackScene({ layers, active, onActivate }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const spread = useCallback((progress: number) => {
    const eased = 1 - (1 - progress) ** 3;
    ref.current?.style.setProperty('--spread', String(0.22 + 0.78 * eased));
  }, []);
  useScrollProgress(ref, spread);

  return (
    <div ref={ref} className={styles.wrap}>
      <IsoScene scale={SCALE} viewBox={VIEW_BOX} className={styles.scene}>
        {layers
          .map((layer, i) => (
            <g
              key={layer}
              className={`${styles.layer} ${layer === active ? styles.active : ''}`}
              style={{ '--row': i - (layers.length - 1) / 2 } as CSSProperties}
              onMouseEnter={() => onActivate(layer)}
              onMouseLeave={() => onActivate(null)}
            >
              <g className={styles.slab}><Box at={[0, 0, 0]} size={[8, 6, SLAB]} /></g>
              {PARTS[layer]}
            </g>
          ))
          .reverse()}
      </IsoScene>
    </div>
  );
}
