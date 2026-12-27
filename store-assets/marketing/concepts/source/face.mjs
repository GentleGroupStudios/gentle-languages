import { shaded, S, E } from './lib.mjs';
export function eyes(ink, type, cx1, cx2, cy, rx = 14, ry = 18) {
  if (type === 'happy') return [cx1, cx2].map((x) => S(`M${x - rx} ${cy + 4} Q${x} ${cy - rx} ${x + rx} ${cy + 4}`, ink, 7)).join('');
  if (type === 'closed') return [cx1, cx2].map((x) => S(`M${x - rx} ${cy} Q${x} ${cy + 12} ${x + rx} ${cy}`, ink, 6)).join('');
  const dx = type === 'up' ? 5 : 0, dy = type === 'up' ? -6 : type === 'down' ? 6 : 0;
  return [cx1, cx2].map((x) => E(x + dx, cy + dy, rx, ry, ink) +
    `<circle cx="${x - rx * 0.3 + dx}" cy="${cy - ry * 0.4 + dy}" r="${rx * 0.4}" fill="#fff"/><circle cx="${x + rx * 0.36 + dx}" cy="${cy + ry * 0.33 + dy}" r="${rx * 0.17}" fill="#fff" opacity=".8"/>`).join('');
}
export function mouth(ink, type, cx, cy, w = 15) {
  if (type === 'open') return shaded(`M${cx - w} ${cy - 3} Q${cx} ${cy - 1} ${cx + w} ${cy - 3} Q${cx + w - 2} ${cy + 18} ${cx} ${cy + 18} Q${cx - w + 2} ${cy + 18} ${cx - w} ${cy - 3} Z`, '#6E2626', [E(cx, cy + 18, w * 0.66, 7, '#E8796A')], ink, 5);
  if (type === 'o') return E(cx, cy + 4, 6, 7, '#6E2626', `stroke="${ink}" stroke-width="4"`);
  if (type === 'sleep') return S(`M${cx - 7} ${cy + 2} Q${cx} ${cy + 7} ${cx + 7} ${cy + 2}`, ink, 5);
  if (type === 'flat') return S(`M${cx - 8} ${cy + 3} Q${cx} ${cy + 6} ${cx + 8} ${cy + 3}`, ink, 5);
  return S(`M${cx - w} ${cy - 1} Q${cx} ${cy + 13} ${cx + w} ${cy - 1}`, ink, 6);
}
