import { useI18n } from '../../i18n';
import { boxCorners, viewBoxFor, type BoxSpec, type Point3 } from '../../lib/iso';
import { Accent, Box, Cylinder, Grid, IsoScene, Line, Route, Tag } from '../iso/Iso';

const SCALE = 36;

const MODEL: BoxSpec[] = [
  { at: [-7, -7, 0], size: [4, 4, 1.6], floors: 2 },
  { at: [-6.4, -6.4, 1.6], size: [2.8, 2.8, 2.4], floors: 3 },
  { at: [-5.8, -5.8, 4], size: [1.6, 1.6, 2.6] },
];
const QUEUE: BoxSpec[] = Array.from({ length: 6 }, (_, i) => ({ at: [i * 1.25, -6.2, 0], size: [0.55, 2.4, 1.7] }));
const API: BoxSpec = { at: [0, -1.2, 0], size: [3.2, 3.4, 4.6], floors: 7 };
const APP: BoxSpec = { at: [-6, 5.6, 0], size: [4.2, 0.4, 3] };
const SCREEN_LINES: Point3[][] = [
  [[-5.6, 6, 2.5], [-2.2, 6, 2.5]],
  [[-5.6, 6, 1.9], [-3.6, 6, 1.9]],
  [[-5.6, 6, 1.3], [-3, 6, 1.3]],
];
const GROUND: Point3[] = [[-8, -8, 0], [10, -8, 0], [10, 9, 0], [-8, 9, 0]];

const VIEW_BOX = viewBoxFor(SCALE, [...GROUND, ...MODEL.flatMap(boxCorners)], 24);

export default function SystemScene({ className }: { className?: string }) {
  const { labels, sceneAlt } = useI18n().t.hero;
  return (
    <IsoScene scale={SCALE} viewBox={VIEW_BOX} label={sceneAlt} className={className}>
      <Grid from={[-8, -8]} to={[10, 9]} />
      <Route seconds={5} points={[[-4, 6, 0], [-4, 0.5, 0], [1, 0.5, 0]]} />
      <Route seconds={3.4} points={[[2, 0.5, 0], [8, 0.5, 0]]} />
      <Route seconds={3} points={[[1.5, 0, 0], [1.5, -5, 0]]} />
      <Route seconds={3} points={[[0, -5, 0], [-5, -5, 0]]} />
      <Route seconds={4} packets={2} points={[[0, -1, 0], [-5, -1, 0], [-5, -3, 0]]} />

      {MODEL.map((box, i) => <Box key={i} order={i + 1} {...box} />)}
      {QUEUE.map((box, i) => <Box key={i} order={i + 4} {...box} />)}
      <Accent><Box order={10} {...API} /></Accent>
      <Cylinder order={11} at={[7.6, 0.5, 0]} radius={1.6} height={2.8} floors={3} />
      <Box order={12} {...APP} />
      {SCREEN_LINES.map((points, i) => <Line key={i} order={12} variant="thin" points={points} />)}

      <Tag at={[-5, -5, 6.6]} offset={[70, -34]}>{labels.model}</Tag>
      <Tag at={[6.6, -5, 1.7]} offset={[40, -70]}>{labels.queue}</Tag>
      <Tag at={[7.6, 0.5, 2.8]} offset={[84, 64]}>{labels.database}</Tag>
      <Tag at={[3.2, 2.2, 0]} offset={[-46, 62]}>{labels.api}</Tag>
      <Tag at={[-5.8, 5.8, 3]} offset={[-30, -46]}>{labels.app}</Tag>
    </IsoScene>
  );
}
