import type { Palette, Severity } from '~/lib/types';

// Two palettes for the accessible cluster. Neither is the only carrier of
// meaning: shape, position, text and sound say the same thing.
//
// iso:   the familiar red / amber / green / blue convention.
// okabe: the Okabe–Ito palette, designed to stay distinguishable for the
//        most common color vision deficiencies. Hues also differ in lightness.

export const PALETTES: Record<Palette, Record<Severity | 'turn' | 'beam', string>> = {
  iso: { critical: '#FF3B30', warning: '#FFB000', info: '#C9D1DD', turn: '#34C759', beam: '#3D7BFF' },
  okabe: { critical: '#D55E00', warning: '#F0E442', info: '#C9D1DD', turn: '#009E73', beam: '#56B4E9' },
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'Stop',
  warning: 'Soon',
  info: 'On',
};

export function colorFor(palette: Palette, severity: Severity, icon: string) {
  const p = PALETTES[palette];
  if (severity === 'info' && (icon === 'left' || icon === 'right')) return p.turn;
  if (severity === 'info' && icon === 'highbeam') return p.beam;
  return p[severity];
}
