/**
 * Isometric projection. x runs to the lower right, y to the lower left, z up.
 * `scale` is the length of one unit in SVG user units.
 */
export type Point2 = readonly [number, number];
export type Point3 = readonly [number, number, number];

export type BoxSpec = {
  /** Corner with the lowest x, y and z. */
  at: Point3;
  size: Point3;
  floors?: number;
};

export type CylinderSpec = {
  /** Centre of the base. */
  at: Point3;
  radius: number;
  height: number;
  floors?: number;
};

const COS_30 = 0.866;
const round = (value: number) => Math.round(value * 10) / 10 + 0;

export function project(scale: number, [x, y, z]: Point3): Point2 {
  return [round((x - y) * scale * COS_30), round((x + y) * scale * 0.5 - z * scale)];
}

export function linePath(scale: number, points: readonly Point3[], close = false): string {
  return `M${points.map((point) => project(scale, point).join(' ')).join('L')}${close ? 'Z' : ''}`;
}

const levels = (z: number, height: number, floors = 1) =>
  Array.from({ length: floors - 1 }, (_, i) => z + (height * (i + 1)) / floors);

export function boxPaths(scale: number, { at: [x, y, z], size: [w, d, h], floors }: BoxSpec) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  const line = (points: Point3[], close = false) => linePath(scale, points, close);

  return {
    top: line([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], true),
    left: line([[x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]], true),
    right: line([[X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z]], true),
    outline: [
      line([[x, Y, z], [x, Y, Z], [x, y, Z], [X, y, Z], [X, y, z], [X, Y, z]], true),
      line([[x, Y, Z], [X, Y, Z], [X, y, Z]]),
      line([[X, Y, Z], [X, Y, z]]),
    ],
    floors: levels(z, h, floors).map((level) => line([[x, Y, level], [X, Y, level], [X, y, level]])),
  };
}

export function cylinderPaths(scale: number, { at, radius, height, floors }: CylinderSpec) {
  const [cx, base] = project(scale, at);
  const top = round(base - height * scale);
  const rx = round(radius * scale * COS_30 * Math.SQRT2);
  const ry = round(radius * scale * 0.5 * Math.SQRT2);
  const left = round(cx - rx);
  const right = round(cx + rx);
  const side = `M${left} ${top}V${base}A${rx} ${ry} 0 0 0 ${right} ${base}V${top}`;

  return {
    lid: { cx, cy: top, rx, ry },
    side,
    floors: levels(0, height, floors).map((level) => {
      const y = round(base - level * scale);
      return `M${left} ${y}A${rx} ${ry} 0 0 0 ${right} ${y}`;
    }),
  };
}

export function boxCorners({ at: [x, y, z], size: [w, d, h] }: BoxSpec): Point3[] {
  return [x, x + w].flatMap((cx) => [y, y + d].flatMap((cy) => [z, z + h].map((cz): Point3 => [cx, cy, cz])));
}

/** Points on both rims that are furthest left, right, up and down once projected. */
export function cylinderCorners({ at: [x, y, z], radius, height }: CylinderSpec): Point3[] {
  const r = radius * Math.SQRT1_2;
  return [z, z + height].flatMap((level): Point3[] => [
    [x - r, y - r, level],
    [x - r, y + r, level],
    [x + r, y - r, level],
    [x + r, y + r, level],
  ]);
}

export function viewBoxFor(scale: number, points: readonly Point3[], padding = 6): string {
  const projected = points.map((point) => project(scale, point));
  const xs = projected.map(([x]) => x);
  const ys = projected.map(([, y]) => y);
  const left = Math.min(...xs) - padding;
  const top = Math.min(...ys) - padding;
  return [left, top, Math.max(...xs) + padding - left, Math.max(...ys) + padding - top].map(round).join(' ');
}
