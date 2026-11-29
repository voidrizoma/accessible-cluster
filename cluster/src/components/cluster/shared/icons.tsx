import { component$ } from '@builder.io/qwik';

// Telltale icons, drawn from scratch as simple strokes (24×24).
// Inspired by the ISO 2575 meanings, not copied from any manufacturer.

export const TelltaleIcon = component$<{ name: string; size?: number }>(({ name, size = 28 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {name === 'oil' && (
        <>
          <path d="M2 11h3l2-2h6l2 2 6-3-5 8H7l-2-3H2z" />
          <path d="M20 16.5c0 1-.6 1.6-1.2 1.6s-1.2-.6-1.2-1.6.6-1.6 1.2-2.4c.6.8 1.2 1.4 1.2 2.4z" />
        </>
      )}
      {name === 'coolant' && (
        <>
          <path d="M12 3v9" />
          <path d="M12 3h3M12 6h3M12 9h3" />
          <circle cx="12" cy="14.5" r="2.2" />
          <path d="M3 20c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
        </>
      )}
      {name === 'brake' && (
        <>
          <circle cx="12" cy="12" r="6" />
          <path d="M12 9v3.5M12 15h.01" />
          <path d="M4.5 6a9.5 9.5 0 0 0 0 12M19.5 6a9.5 9.5 0 0 1 0 12" />
        </>
      )}
      {name === 'parking' && (
        <>
          <circle cx="12" cy="12" r="6" />
          <path d="M10.5 15V9h2a1.75 1.75 0 0 1 0 3.5h-2" />
          <path d="M4.5 6a9.5 9.5 0 0 0 0 12M19.5 6a9.5 9.5 0 0 1 0 12" />
        </>
      )}
      {name === 'belt' && (
        <>
          <circle cx="12" cy="4.5" r="2" />
          <path d="M7.5 21v-7a4.5 4.5 0 0 1 9 0v7" />
          <path d="M8 9.5l8 8" />
        </>
      )}
      {name === 'abs' && (
        <>
          <circle cx="12" cy="12" r="7.5" />
          <text x="12" y="14.6" text-anchor="middle" font-size="6.6" font-weight="700" fill="currentColor" stroke="none" font-family="Inter, system-ui, sans-serif">ABS</text>
        </>
      )}
      {name === 'esc' && (
        <>
          <path d="M5 13l2-5h10l2 5v3H5z" />
          <path d="M7 19c1.2-1 2.4-1 3.6 0M13.4 19c1.2-1 2.4-1 3.6 0" />
        </>
      )}
      {name === 'tire' && (
        <>
          <path d="M5.5 18a7.5 7.5 0 1 1 13 0" />
          <path d="M4 18h16" />
          <path d="M12 9v4.5M12 16h.01" />
        </>
      )}
      {name === 'fuel' && (
        <>
          <path d="M4 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15z" />
          <path d="M6.5 8h4" />
          <path d="M13 10h2l2 2v5.5a1.2 1.2 0 0 0 2.4 0V8L17 5.5" />
        </>
      )}
      {name === 'highbeam' && (
        <>
          <path d="M11 5c-3.5 0-5.5 3.2-5.5 7s2 7 5.5 7c1.6 0 2.5-3.2 2.5-7s-.9-7-2.5-7z" />
          <path d="M16 7.5h5M16 12h5M16 16.5h5" />
        </>
      )}
      {name === 'left' && <path d="M10 5l-7 7 7 7M3 12h18" />}
      {name === 'right' && <path d="M14 5l7 7-7 7M21 12H3" />}
    </svg>
  );
});
