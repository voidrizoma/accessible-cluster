import { component$ } from '@builder.io/qwik';

// A small vertical gauge (coolant, fuel). Shared by both clusters.
// `zone` marks the dangerous end. The typical cluster paints it red only;
// the accessible one adds a hatch pattern so it doesn't depend on color.

export interface BarGaugeProps {
  label: string;
  low: string;
  high: string;
  ratio: number; // 0..1
  zone: 'top' | 'bottom';
  zoneSize: number; // 0..1
  zoneColor: string;
  hatched?: boolean;
  ariaLabel: string;
  inZone: boolean;
}

export const BarGauge = component$<BarGaugeProps>((p) => {
  const h = 150;
  const fillH = Math.max(0, Math.min(1, p.ratio)) * h;
  const zoneH = p.zoneSize * h;
  const zoneY = p.zone === 'top' ? 20 : 20 + h - zoneH;
  const patternId = `hatch-${p.label.toLowerCase()}`;

  return (
    <svg viewBox="0 0 90 210" width="80" height="190" role="img" aria-label={p.ariaLabel}>
      {p.hatched && (
        <defs>
          <pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill={p.zoneColor} />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#0B0D10" stroke-width="3" />
          </pattern>
        </defs>
      )}
      <text x="45" y="13" text-anchor="middle" font-size="11" fill="#9AA3B2" font-family="Inter, system-ui, sans-serif">{p.high}</text>
      <rect x="33" y="20" width="24" height={h} rx="4" fill="#1A1E25" stroke="#2A2F38" />
      <rect x="33" y={zoneY} width="24" height={zoneH} fill={p.hatched ? `url(#${patternId})` : p.zoneColor} opacity="0.9" />
      <rect x="37" y={20 + h - fillH} width="16" height={fillH} rx="2" fill={p.inZone && !p.hatched ? p.zoneColor : '#C9D1DD'} />
      <text x="45" y="190" text-anchor="middle" font-size="11" fill="#9AA3B2" font-family="Inter, system-ui, sans-serif">{p.low}</text>
      <text x="45" y="206" text-anchor="middle" font-size="11" fill="#9AA3B2" font-family="Inter, system-ui, sans-serif">{p.label}</text>
    </svg>
  );
});
