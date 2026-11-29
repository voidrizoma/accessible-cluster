import { component$ } from '@builder.io/qwik';

// A 270° speedometer. Shared by both clusters.

const START = 135; // degrees
const SWEEP = 270;
const MAX = 200;

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const a = polar(cx, cy, r, from);
  const b = polar(cx, cy, r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
}

export const SpeedDial = component$<{ speed: number; needle: string; showDigital?: boolean }>(
  ({ speed, needle, showDigital = false }) => {
    const clamped = Math.max(0, Math.min(MAX, speed));
    const angle = START + (clamped / MAX) * SWEEP;
    const tip = polar(150, 150, 112, angle);
    const ticks = Array.from({ length: MAX / 20 + 1 }, (_, i) => i * 20);

    return (
      <svg viewBox="0 0 300 300" width="270" height="270" role="img" aria-label={`Speed ${Math.round(speed)} kilometers per hour`}>
        <path d={arc(150, 150, 128, START, START + SWEEP)} stroke="#2A2F38" stroke-width="10" fill="none" stroke-linecap="round" />
        <path d={arc(150, 150, 128, START, angle + 0.01)} stroke="#5B6472" stroke-width="10" fill="none" stroke-linecap="round" />
        {ticks.map((value) => {
          const deg = START + (value / MAX) * SWEEP;
          const outer = polar(150, 150, 116, deg);
          const inner = polar(150, 150, 104, deg);
          const label = polar(150, 150, 86, deg);
          return (
            <g key={value}>
              <line x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#9AA3B2" stroke-width="2" />
              <text x={label.x} y={label.y + 5} text-anchor="middle" font-size="14" fill="#9AA3B2" font-family="Inter, system-ui, sans-serif">
                {value}
              </text>
            </g>
          );
        })}
        <line x1="150" y1="150" x2={tip.x} y2={tip.y} stroke={needle} stroke-width="4" stroke-linecap="round" />
        <circle cx="150" cy="150" r="9" fill={needle} />
        {showDigital ? (
          <>
            <text x="150" y="222" text-anchor="middle" font-size="46" font-weight="700" fill="#F4F6FA" font-family="Inter, system-ui, sans-serif">
              {Math.round(speed)}
            </text>
            <text x="150" y="246" text-anchor="middle" font-size="15" fill="#B7BFCC" font-family="Inter, system-ui, sans-serif">km/h</text>
          </>
        ) : (
          <text x="150" y="232" text-anchor="middle" font-size="14" fill="#9AA3B2" font-family="Inter, system-ui, sans-serif">km/h</text>
        )}
      </svg>
    );
  },
);
