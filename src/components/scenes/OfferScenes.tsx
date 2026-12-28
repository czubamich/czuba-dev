import type { ComponentType } from 'react';
import { boxCorners, viewBoxFor, type BoxSpec, type Point3 } from '../../lib/iso';
import { Accent, Box, Grid, IsoScene, Line } from '../iso/Iso';
import styles from './OfferScenes.module.css';

const SCALE = 40;
const ground = (max: number): Point3[] => [[-1, -1, 0], [max, -1, 0], [max, max, 0], [-1, max, 0]];

const TEAM_HEIGHTS = [1.2, 1.7, 1, 1.5, 4, 1.2, 1, 1.3, 0.9];
const TEAM_ME = 4;
const TEAM = TEAM_HEIGHTS.map(
  (height, i): BoxSpec => ({ at: [Math.floor(i / 3) * 2.2, (i % 3) * 2.2, 0], size: [1.6, 1.6, height] }),
);
const TEAM_VIEW = viewBoxFor(SCALE, [...ground(7), ...TEAM.flatMap(boxCorners)]);

function TeamScene() {
  return (
    <IsoScene scale={SCALE} viewBox={TEAM_VIEW}>
      <Grid from={[-1, -1]} to={[7, 7]} />
      {TEAM.map((box, i) =>
        i === TEAM_ME ? (
          <Accent key={i}><Box order={i} floors={5} {...box} /></Accent>
        ) : (
          <Box key={i} order={i} {...box} />
        ),
      )}
    </IsoScene>
  );
}

const PRODUCT: BoxSpec[] = [
  { at: [0, 0, 0], size: [5, 5, 1.2], floors: 2 },
  { at: [0.7, 0.7, 1.2], size: [3.6, 3.6, 2.4], floors: 4 },
  { at: [1.5, 1.5, 3.6], size: [2, 2, 2], floors: 3 },
];
const PRODUCT_VIEW = viewBoxFor(SCALE, [...ground(6), ...PRODUCT.flatMap(boxCorners)]);

function ProductScene() {
  return (
    <IsoScene scale={SCALE} viewBox={PRODUCT_VIEW}>
      <Grid from={[-1, -1]} to={[6, 6]} />
      <Accent>{PRODUCT.map((box, i) => <Box key={i} order={i * 4} {...box} />)}</Accent>
    </IsoScene>
  );
}

const EXISTING: BoxSpec = { at: [0, 0, 0], size: [5, 5, 2.4], floors: 4 };
const MODULE: BoxSpec = { at: [1.4, 1.4, 4], size: [2.2, 2.2, 1.7], floors: 2 };
const SOCKET: Point3[] = [[1.4, 1.4, 2.4], [3.6, 1.4, 2.4], [3.6, 3.6, 2.4], [1.4, 3.6, 2.4], [1.4, 1.4, 2.4]];
const GUIDES: [number, number][] = [[1.4, 3.6], [3.6, 3.6], [3.6, 1.4]];
const MODULE_VIEW = viewBoxFor(SCALE, [...ground(6), ...boxCorners(MODULE)]);

function ModuleScene() {
  return (
    <IsoScene scale={SCALE} viewBox={MODULE_VIEW}>
      <Grid from={[-1, -1]} to={[6, 6]} />
      <Box {...EXISTING} />
      <Line variant="dashed" points={SOCKET} />
      {GUIDES.map(([x, y]) => (
        <Line key={`${x} ${y}`} variant="dashed" points={[[x, y, 2.4], [x, y, 4]]} />
      ))}
      <Accent className={styles.module}><Box order={8} {...MODULE} /></Accent>
    </IsoScene>
  );
}

export const OFFER_SCENES: Record<'b2b' | 'project' | 'ai', ComponentType> = {
  b2b: TeamScene,
  project: ProductScene,
  ai: ModuleScene,
};
