import { createContext, useContext, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { boxPaths, cylinderPaths, linePath, project, type BoxSpec, type CylinderSpec, type Point3 } from '../../lib/iso';
import styles from './Iso.module.css';

const ScaleContext = createContext(1);

/** Position in the drawing sequence: higher numbers are drawn later. */
const inOrder = (order: number) => ({ '--order': order }) as CSSProperties;

type SceneProps = {
  scale: number;
  viewBox: string;
  /** Text alternative. Leave out when the drawing only repeats the text next to it. */
  label?: string;
  className?: string;
  children: ReactNode;
};

export function IsoScene({ scale, viewBox, label, className = '', children }: SceneProps) {
  const ref = useRef<SVGSVGElement>(null);
  const { visible, seen } = useInView(ref);

  useEffect(() => {
    if (visible) ref.current?.unpauseAnimations();
    else ref.current?.pauseAnimations();
  }, [visible]);

  return (
    <ScaleContext value={scale}>
      <svg
        ref={ref}
        viewBox={viewBox}
        className={`${styles.scene} ${seen ? '' : styles.blank} ${className}`}
        {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      >
        {children}
      </svg>
    </ScaleContext>
  );
}

/** Marks what Michael builds. */
export function Accent({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <g className={`${styles.accent} ${className}`}>{children}</g>;
}

export function Box({ order = 0, ...spec }: BoxSpec & { order?: number }) {
  const { top, left, right, outline, floors } = boxPaths(useContext(ScaleContext), spec);
  return (
    <g style={inOrder(order)}>
      <path className={`${styles.face} ${styles.top}`} d={top} />
      <path className={`${styles.face} ${styles.left}`} d={left} />
      <path className={`${styles.face} ${styles.right}`} d={right} />
      {floors.map((d) => (
        <path key={d} className={`${styles.line} ${styles.thin}`} pathLength={1} d={d} />
      ))}
      {outline.map((d) => (
        <path key={d} className={styles.line} pathLength={1} d={d} />
      ))}
    </g>
  );
}

export function Cylinder({ order = 0, ...spec }: CylinderSpec & { order?: number }) {
  const { lid, side, floors } = cylinderPaths(useContext(ScaleContext), spec);
  return (
    <g style={inOrder(order)}>
      <path className={`${styles.face} ${styles.left}`} d={side} />
      <ellipse className={`${styles.face} ${styles.top}`} {...lid} />
      {floors.map((d) => (
        <path key={d} className={`${styles.line} ${styles.thin}`} pathLength={1} d={d} />
      ))}
      <path className={styles.line} pathLength={1} d={side} />
      <ellipse className={styles.line} pathLength={1} {...lid} />
    </g>
  );
}

type LineProps = { points: readonly Point3[]; order?: number; variant?: 'solid' | 'thin' | 'dashed' };

export function Line({ points, order = 0, variant = 'solid' }: LineProps) {
  const d = linePath(useContext(ScaleContext), points);
  if (variant === 'dashed') return <path className={`${styles.dashed} ${styles.late}`} d={d} />;
  return (
    <path
      className={`${styles.line} ${variant === 'thin' ? styles.thin : ''}`}
      style={inOrder(order)}
      pathLength={1}
      d={d}
    />
  );
}

export function Grid({ from, to }: { from: readonly [number, number]; to: readonly [number, number] }) {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const range = (start: number, end: number) => Array.from({ length: end - start + 1 }, (_, i) => start + i);
  return (
    <g className={styles.grid}>
      {range(x0, x1).map((x) => (
        <Line key={`x${x}`} order={x - x0} points={[[x, y0, 0], [x, y1, 0]]} />
      ))}
      {range(y0, y1).map((y) => (
        <Line key={`y${y}`} order={y - y0} points={[[x0, y, 0], [x1, y, 0]]} />
      ))}
    </g>
  );
}

type RouteProps = { points: readonly Point3[]; seconds: number; packets?: number };

/** A connection on the ground with data packets moving along it. */
export function Route({ points, seconds, packets = 3 }: RouteProps) {
  const scale = useContext(ScaleContext);
  const reducedMotion = useReducedMotion();
  const d = linePath(scale, points);
  const [cx, cy] = project(scale, points[Math.floor(points.length / 2)] ?? [0, 0, 0]);

  return (
    <g className={styles.late}>
      <path className={styles.route} d={d} />
      {reducedMotion ? (
        <circle className={styles.packet} r={6} cx={cx} cy={cy} />
      ) : (
        Array.from({ length: packets }, (_, i) => (
          <circle key={i} className={styles.packet} r={6}>
            <animateMotion
              dur={`${seconds}s`}
              begin={`${(-seconds * i) / packets}s`}
              repeatCount="indefinite"
              path={d}
            />
          </circle>
        ))
      )}
    </g>
  );
}

type TagProps = {
  at: Point3;
  /** Where the leader line ends, in SVG units from the point. */
  offset: readonly [number, number];
  children: string;
};

/** A label on a leader line. */
export function Tag({ at, offset: [dx, dy], children }: TagProps) {
  const [x, y] = project(useContext(ScaleContext), at);
  const direction = dx > 0 ? 1 : -1;
  const width = children.length * 9.6 + 6;
  return (
    <g className={`${styles.late} ${styles.tag}`}>
      <path d={`M${x} ${y}l${dx} ${dy}h${width * direction}`} />
      <circle cx={x} cy={y} r={4} />
      <text x={x + dx + 3 * direction} y={y + dy - 8} textAnchor={direction > 0 ? 'start' : 'end'}>
        {children}
      </text>
    </g>
  );
}

type DimensionProps = {
  from: Point3;
  to: Point3;
  labelOffset: readonly [number, number];
  anchor: 'start' | 'end';
  children: string;
};

/** A dimension line: slashed ends and a label at the middle. */
export function Dimension({ from, to, labelOffset: [dx, dy], anchor, children }: DimensionProps) {
  const scale = useContext(ScaleContext);
  const ends = [project(scale, from), project(scale, to)] as const;
  const [[x1, y1], [x2, y2]] = ends;
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} />
      {ends.map(([x, y]) => (
        <path key={`${x} ${y}`} d={`M${x - 7} ${y + 9}L${x + 7} ${y - 9}`} />
      ))}
      <text className={styles.dimension} x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 + dy} textAnchor={anchor}>
        {children}
      </text>
    </g>
  );
}
