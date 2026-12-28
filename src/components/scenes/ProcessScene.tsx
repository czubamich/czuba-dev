import type { CSSProperties } from 'react';
import { useI18n } from '../../i18n';
import { viewBoxFor, type Point3 } from '../../lib/iso';
import { Accent, Box, Dimension, Grid, IsoScene, Line, Route } from '../iso/Iso';
import styles from './ProcessScene.module.css';

const SCALE = 46;
const SIDE = 5;
const FLOOR_HEIGHT = 1.1;
const FLOORS = 6;
/** Floors already standing in the third step. */
const HALFWAY = 3;
const HEIGHT = FLOORS * FLOOR_HEIGHT;

const square = (z: number): Point3[] => [[0, 0, z], [SIDE, 0, z], [SIDE, SIDE, z], [0, SIDE, z], [0, 0, z]];
const SKETCH: Point3[][] = [
  square(0),
  square(HEIGHT),
  ...square(0).slice(0, 4).map(([x, y]): Point3[] => [[x, y, 0], [x, y, HEIGHT]]),
];

const VIEW_BOX = viewBoxFor(SCALE, [[-2, -2, 0], [8, -2, -1], [8, 8, 0], [-2, 8, -1], [0, 0, HEIGHT]], 20);

/** One drawing that matures with the process: sketch, dimensions, half-built, live. */
export default function ProcessScene({ step }: { step: number }) {
  const { dimensions } = useI18n().t.process;
  const show = (...steps: number[]) => `${styles.stage} ${steps.includes(step) ? styles.shown : ''}`;
  const built = step < 2 ? 0 : step === 2 ? HALFWAY : FLOORS;

  return (
    <IsoScene scale={SCALE} viewBox={VIEW_BOX} className={styles.scene}>
      <Grid from={[-2, -2]} to={[8, 8]} />
      <g className={show(3)}>
        <Route seconds={1.6} packets={2} points={[[-2, 2.5, 0], [0, 2.5, 0]]} />
        <Route seconds={1.8} packets={2} points={[[5, 2.5, 0], [8, 2.5, 0]]} />
        <Route seconds={1.8} packets={2} points={[[2.5, 5, 0], [2.5, 8, 0]]} />
      </g>
      <g className={show(0, 1, 2)}>
        {SKETCH.map((points, i) => <Line key={i} variant="dashed" points={points} />)}
      </g>
      <Accent>
        {Array.from({ length: FLOORS }, (_, i) => (
          <g
            key={i}
            className={`${styles.floor} ${i < built ? styles.placed : ''}`}
            style={{ '--delay': `${(i % HALFWAY) * 0.16}s` } as CSSProperties}
          >
            <Box at={[0, 0, i * FLOOR_HEIGHT]} size={[SIDE, SIDE, FLOOR_HEIGHT]} floors={2} />
          </g>
        ))}
      </Accent>
      <g className={show(1, 2)}>
        <Dimension from={[0, 6.6, 0]} to={[5, 6.6, 0]} labelOffset={[-14, 26]} anchor="end">{dimensions.scope}</Dimension>
        <Dimension from={[6.6, 0, 0]} to={[6.6, 5, 0]} labelOffset={[14, 26]} anchor="start">{dimensions.schedule}</Dimension>
        <Dimension from={[6.1, -1.1, 0]} to={[6.1, -1.1, HEIGHT]} labelOffset={[16, 6]} anchor="start">{dimensions.cost}</Dimension>
      </g>
    </IsoScene>
  );
}
