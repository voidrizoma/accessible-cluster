import { component$ } from '@builder.io/qwik';
import { TelltaleIcon } from '../shared/icons';
import type { Severity } from '~/lib/types';

// Severity is encoded by SHAPE first, color second:
//   critical = solid octagon (like a stop sign)
//   warning  = triangle outline (like a caution sign)
//   info     = plain icon, no frame
// Someone who can't tell red from green still reads the shape.

export const SeverityBadge = component$<{ severity: Severity; icon: string; color: string; size?: number }>(
  ({ severity, icon, color, size = 56 }) => {
    const iconSize = Math.round(size * (severity === 'warning' ? 0.36 : 0.46));
    return (
      <span class="badge" style={{ width: `${size}px`, height: `${size}px` }}>
        <svg viewBox="0 0 56 56" width={size} height={size} aria-hidden="true" class="badge-shape">
          {severity === 'critical' && (
            <polygon points="17,2 39,2 54,17 54,39 39,54 17,54 2,39 2,17" fill={color} />
          )}
          {severity === 'warning' && (
            <polygon points="28,4 53,50 3,50" fill="none" stroke={color} stroke-width="4" stroke-linejoin="round" />
          )}
        </svg>
        <span
          class="badge-icon"
          style={{
            color: severity === 'critical' ? '#0B0D10' : color,
            paddingTop: severity === 'warning' ? `${Math.round(size * 0.16)}px` : '0',
          }}
        >
          <TelltaleIcon name={icon} size={iconSize} />
        </span>
      </span>
    );
  },
);
