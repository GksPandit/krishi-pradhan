export const createCurvedRoute = (
  start,
  end,
  curvature = 0.2,
  segments = 60
) => {
  const [startLat, startLng] = start;
  const [endLat, endLng] = end;

  const midLat = (startLat + endLat) / 2;
  const midLng = (startLng + endLng) / 2;

  const distance = Math.hypot(
    endLat - startLat,
    endLng - startLng
  );

  const controlLat = midLat + distance * curvature;
  const controlLng = midLng;

  const points = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;

    const lat =
      (1 - t) ** 2 * startLat +
      2 * (1 - t) * t * controlLat +
      t ** 2 * endLat;

    const lng =
      (1 - t) ** 2 * startLng +
      2 * (1 - t) * t * controlLng +
      t ** 2 * endLng;

    points.push([lat, lng]);
  }

  return points;
};