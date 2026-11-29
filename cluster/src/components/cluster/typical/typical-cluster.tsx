import { component$ } from '@builder.io/qwik';
import { SpeedDial } from '../shared/speed-dial';
import { BarGauge } from '../shared/bar-gauge';
import { TelltaleIcon } from '../shared/icons';
import type { Telltale, VehicleState } from '~/lib/types';
import { SIGNALS } from '~/lib/vehicle';

// The baseline: how most clusters communicate today.
// - Each light has one fixed ISO color, whatever the context.
// - Lights sit in a fixed row, in a fixed order. No hierarchy.
// - No text, no sound. Meaning lives in the icon and its color.

export const ISO_COLORS = { red: '#FF3B30', amber: '#FFB000', green: '#34C759', blue: '#3D7BFF' } as const;

// Fixed slot order, like the physical layout of a real cluster.
const SLOTS = ['left', 'highbeam', 'parking', 'brake', 'belt', 'oil', 'coolant', 'abs', 'esc', 'tire', 'fuel', 'right'];

export const TypicalCluster = component$<{ state: VehicleState; telltales: Telltale[] }>(({ state, telltales }) => {
  const speed = Number(state[SIGNALS.speed] ?? 0);
  const coolant = Number(state[SIGNALS.coolantTemp] ?? 0);
  const fuel = Number(state[SIGNALS.fuelLevel] ?? 0);
  const active = new Map(telltales.map((t) => [t.id, t]));

  return (
    <section class="cluster" aria-label="Typical cluster: color only">
      <div class="cluster-gauges">
        <BarGauge
          label="TEMP" low="C" high="H" ratio={(coolant - 50) / 80} zone="top" zoneSize={0.2}
          zoneColor={ISO_COLORS.red} inZone={coolant >= 115}
          ariaLabel={`Coolant temperature ${Math.round(coolant)} degrees`}
        />
        <SpeedDial speed={speed} needle={ISO_COLORS.red} />
        <BarGauge
          label="FUEL" low="E" high="F" ratio={fuel / 100} zone="bottom" zoneSize={0.15}
          zoneColor={ISO_COLORS.red} inZone={fuel < 12}
          ariaLabel={`Fuel ${Math.round(fuel)} percent`}
        />
      </div>
      <ul class="typical-row" aria-label="Warning lights">
        {SLOTS.map((slot) => {
          const t = active.get(slot);
          return (
            <li key={slot} class={['typical-slot', t?.blinks ? 'blink' : '']} style={{ color: t ? ISO_COLORS[t.isoColor] : '#1E232B' }}>
              <TelltaleIcon name={slot} size={30} />
              {t && <span class="sr-only">{t.title}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
});
