/** A pickleball court in perspective. Kitchen lines sit 7 ft from the net on a 44 ft court. */
export const courtGeometry = (farWidth: number, nearWidth: number, top: number, bottom: number, center: number) => {
  const ratio = nearWidth / farWidth;
  const point = (across: number, depth: number): [number, number] => {
    const width = farWidth / (1 - depth * (1 - 1 / ratio));
    const drop = (width - farWidth) / (nearWidth - farWidth);
    return [center + (across - 0.5) * width, top + drop * (bottom - top)];
  };
  const path = (points: [number, number][]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
  const k1 = 15 / 44;
  const k2 = 29 / 44;
  const [leftX, leftY] = point(-0.04, 0.5);
  const [rightX] = point(1.04, 0.5);
  return {
    outline: `${path([point(0, 0), point(1, 0), point(1, 1), point(0, 1)])}Z`,
    kitchen: `${path([point(0, k1), point(1, k1), point(1, k2), point(0, k2)])}Z`,
    lines: [[[0, k1], [1, k1]], [[0, k2], [1, k2]], [[0.5, 0], [0.5, k1]], [[0.5, k2], [0.5, 1]]]
      .map(([a, b]) => path([point(a[0], a[1]), point(b[0], b[1])])).join(''),
    net: { leftX, rightX, y: leftY, center },
  };
};
