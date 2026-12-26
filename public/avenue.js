// Street coordinates in metres, positive v points towards the ocean.
export const angle = -Math.atan2(0.691, 0.723)
const c = Math.cos(angle),
  s = Math.sin(angle)
export const avenue = (u, v) => [u * c + v * s, -41 - u * s + v * c]
export const local = (x, z) => [x * c - (z + 41) * s, x * s + (z + 41) * c]
export const center = (u) =>
  u < -110
    ? 1.1 - (u + 110) * 0.007
    : u < -22
      ? 0.3 - (u + 22) * 0.009
      : u < 133
        ? 0.4
        : u < 198
          ? 0.5 + (u - 133) * 0.052
          : 3.88 + (u - 198) * 0.095

// A covered passage continues from the curved canopy to the open courtyard.
export function inPassage(x, z) {
  const [u, v] = local(x, z)
  return u > -19.15 && u < -9.85 && v < -11 && v > -30
}

// Stay on the chosen side of the avenue. Smoothly turn towards the shop fronts
// and major entrances as they come into view.
export function promenade(u, inland = false) {
  const bell = (a, w) => Math.exp(-(((u - a) / w) ** 2))
  const v = center(u) + (inland ? -10.1 : 10.28)
  const glance = inland
    ? 0.55 * bell(-22, 9) - 1.06 * bell(77, 19) + 0.38 * bell(35, 14) - 0.83 * bell(209, 33)
    : 1.14 * bell(-19, 23) +
      0.56 * bell(210, 34) -
      0.67 * bell(67, 16) -
      0.49 * bell(-93, 19) -
      0.5 * bell(271, 18)
  const yaw = Math.PI / 2 - angle - glance + Math.atan((center(u + 5) - center(u - 5)) * 0.1)
  return {
    point: avenue(u, v),
    yaw,
    pitch: inland
      ? 0.085 + 0.15 * bell(-22, 9) + 0.204 * bell(77, 19)
      : 0.065 + 0.143 * bell(-19, 23) + 0.24 * bell(67, 16) + 0.17 * bell(210, 34),
  }
}
