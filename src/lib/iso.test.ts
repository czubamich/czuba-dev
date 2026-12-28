import { describe, expect, it } from 'vitest';
import { boxCorners, boxPaths, cylinderCorners, cylinderPaths, linePath, project, viewBoxFor, type Point3 } from './iso';

const inside = (viewBox: string, [x, y]: readonly [number, number]) => {
  const [left, top, width, height] = viewBox.split(' ').map(Number) as [number, number, number, number];
  return x >= left - 0.1 && y >= top - 0.1 && x <= left + width + 0.1 && y <= top + height + 0.1;
};

describe('project', () => {
  it('maps the axes to an isometric view', () => {
    expect(project(10, [0, 0, 0])).toEqual([0, 0]);
    expect(project(10, [1, 0, 0])).toEqual([8.7, 5]);
    expect(project(10, [0, 1, 0])).toEqual([-8.7, 5]);
    expect(project(10, [0, 0, 1])).toEqual([0, -10]);
  });
});

describe('linePath', () => {
  it('joins projected points and closes on request', () => {
    const points: Point3[] = [[0, 0, 0], [0, 0, 1]];
    expect(linePath(10, points)).toBe('M0 0L0 -10');
    expect(linePath(10, points, true)).toBe('M0 0L0 -10Z');
  });
});

describe('boxPaths', () => {
  it('draws one line between each pair of floors', () => {
    const box = { at: [0, 0, 0], size: [2, 2, 3] } as const;
    expect(boxPaths(10, box).floors).toHaveLength(0);
    expect(boxPaths(10, { ...box, floors: 3 }).floors).toHaveLength(2);
  });
});

describe('cylinderPaths', () => {
  it('puts the lid at the given height', () => {
    expect(cylinderPaths(10, { at: [0, 0, 0], radius: 1, height: 2 }).lid).toMatchObject({ cx: 0, cy: -20 });
  });
});

describe('viewBoxFor', () => {
  it('contains the whole box plus padding', () => {
    const corners = boxCorners({ at: [-1, 2, 0], size: [3, 1, 4] });
    const viewBox = viewBoxFor(20, corners, 5);
    expect(corners).toHaveLength(8);
    expect(corners.every((corner) => inside(viewBox, project(20, corner)))).toBe(true);
  });

  it('contains the full outline of a cylinder', () => {
    const cylinder = { at: [0, 0, 0], radius: 2, height: 1 } as const;
    const viewBox = viewBoxFor(10, cylinderCorners(cylinder), 0);
    const { lid } = cylinderPaths(10, cylinder);
    expect(inside(viewBox, [lid.cx - lid.rx, lid.cy])).toBe(true);
    expect(inside(viewBox, [lid.cx, lid.cy - lid.ry])).toBe(true);
    expect(inside(viewBox, [lid.cx, lid.ry])).toBe(true);
  });
});
