/** Holes of a perforated ball, projected from a sphere so the ones near the edge look foreshortened. */
export const ballHoles = (radius: number) => {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const count = 34;
  return Array.from({ length: count }, (_, i) => {
    const flat = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - flat * flat);
    const x0 = ring * Math.cos(golden * i);
    const z0 = ring * Math.sin(golden * i);
    const x = x0 * Math.cos(0.45) + z0 * Math.sin(0.45);
    const z1 = -x0 * Math.sin(0.45) + z0 * Math.cos(0.45);
    const y = flat * Math.cos(0.3) - z1 * Math.sin(0.3);
    const depth = flat * Math.sin(0.3) + z1 * Math.cos(0.3);
    const cx = x * radius * 0.93;
    const cy = y * radius * 0.93;
    return { cx, cy, depth, size: radius * 0.125, angle: (Math.atan2(cy, cx) * 180) / Math.PI };
  }).filter((hole) => hole.depth >= 0.2);
};
