// Temperate's colours. Two kinds, on purpose:
//  - ACCENTS colour buttons, links, the open slat of the grille and the form's
//    progress on the light pages. Every one keeps white text readable on it
//    and stays readable as text on the plaster background (WCAG AA, 4.5:1 or
//    more; measured below) — the owner picks one in the dashboard and cannot
//    pick anything else.
//  - The two "air" colours in index.css are fixed and live on the night-indigo
//    panels only: --ember (warm, 8.0:1 on night) for the main buttons there and
//    --ice (cool, 10.6:1 on night) for labels. Never on plaster.

export const ACCENTS = [
  { value: '#3a43a3', label: 'Indigo' }, // 8.36:1 under white text, 7.47:1 on plaster
  { value: '#12596b', label: 'Petrol' }, // 7.87:1 / 7.03:1
  { value: '#a3283a', label: 'Crimson' }, // 7.19:1 / 6.42:1
  { value: '#22604a', label: 'Pine' }, // 7.39:1 / 6.61:1
  { value: '#33363f', label: 'Charcoal' }, // 12.0:1 / 10.7:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.8);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
