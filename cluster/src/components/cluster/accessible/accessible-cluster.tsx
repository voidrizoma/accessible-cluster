import { component$, useSignal, useTask$ } from '@builder.io/qwik';
import { isBrowser } from '@builder.io/qwik/build';
import { SpeedDial } from '../shared/speed-dial';
import { BarGauge } from '../shared/bar-gauge';
import { TelltaleIcon } from '../shared/icons';
import { SeverityBadge } from './severity-badge';
import { PALETTES, SEVERITY_LABEL, colorFor } from './palettes';
import { playCue } from './sound';
import type { Palette, Telltale, VehicleState } from '~/lib/types';
import { SIGNALS } from '~/lib/vehicle';

// The accessible cluster. Same data, same gauges. What changes:
// 1. Severity is judged in context (the parking brake is "info" when parked).
// 2. Severity is encoded five ways: shape, position, text, sound and color.
// 3. Lights are ordered by urgency, and the most urgent one gets the center.
// 4. Gauges show numbers and hatch their danger zone instead of only coloring it.

export const AccessibleCluster = component$<{
  state: VehicleState;
  telltales: Telltale[];
  palette: Palette;
  sound: boolean;
}>(({ state, telltales, palette, sound }) => {
  const speed = Number(state[SIGNALS.speed] ?? 0);
  const coolant = Number(state[SIGNALS.coolantTemp] ?? 0);
  const fuel = Number(state[SIGNALS.fuelLevel] ?? 0);
  const colors = PALETTES[palette];

  const critical = telltales.filter((t) => t.severity === 'critical');
  const warnings = telltales.filter((t) => t.severity === 'warning');
  const info = telltales.filter((t) => t.severity === 'info');
  const lead = critical[0] ?? warnings[0];

  // Play a cue once when a new critical or warning light appears.
  const heard = useSignal<string[]>([]);
  const urgentKey = [...critical, ...warnings].map((t) => `${t.id}:${t.severity}`).join('|');
  useTask$(({ track }) => {
    track(() => urgentKey);
    if (!isBrowser) return;
    const now = urgentKey ? urgentKey.split('|') : [];
    const fresh = now.filter((key) => !heard.value.includes(key));
    if (sound && fresh.length) playCue(fresh.some((k) => k.endsWith(':critical')) ? 'critical' : 'warning');
    heard.value = now;
  });

  return (
    <section class="cluster" aria-label="Accessible cluster: shape, text, position and sound">
      <div class="cluster-gauges accessible-gauges">
        <div class="gauge-with-readout">
          <BarGauge
            label="TEMP" low="C" high="H" ratio={(coolant - 50) / 80} zone="top" zoneSize={0.2}
            zoneColor={colors.critical} hatched inZone={coolant >= 115}
            ariaLabel={`Coolant temperature ${Math.round(coolant)} degrees`}
          />
          <span class="readout">{Math.round(coolant)}°C{coolant >= 115 ? ' · HOT' : ''}</span>
        </div>

        <SpeedDial speed={speed} needle="#F4F6FA" showDigital />

        <div class="message-zone" aria-live="assertive">
          {lead ? (
            <div class={['lead', lead.severity === 'critical' ? 'lead-critical' : 'lead-warning']} style={{ borderColor: colorFor(palette, lead.severity, lead.icon) }}>
              {/* The key forces a fresh badge when the lead light changes, so its shape and icon always match. */}
              <SeverityBadge key={`${lead.id}:${lead.severity}`} severity={lead.severity} icon={lead.icon} color={colorFor(palette, lead.severity, lead.icon)} size={64} />
              <div class="lead-text">
                <span class="lead-kicker">{SEVERITY_LABEL[lead.severity]}</span>
                <strong class="lead-title">{lead.title}</strong>
                <span class="lead-action">{lead.action}</span>
              </div>
            </div>
          ) : (
            <p class="all-clear">No warnings</p>
          )}

          <ul class="secondary" aria-label="Other warnings">
            {[...critical, ...warnings]
              .filter((t) => t !== lead)
              .map((t) => (
                <li key={`${t.id}:${t.severity}`} class="secondary-item">
                  <SeverityBadge severity={t.severity} icon={t.icon} color={colorFor(palette, t.severity, t.icon)} size={44} />
                  <span>
                    <strong>{SEVERITY_LABEL[t.severity]}:</strong> {t.title}
                  </span>
                </li>
              ))}
          </ul>
        </div>

        <div class="gauge-with-readout">
          <BarGauge
            label="FUEL" low="E" high="F" ratio={fuel / 100} zone="bottom" zoneSize={0.15}
            zoneColor={colors.warning} hatched inZone={fuel < 12}
            ariaLabel={`Fuel ${Math.round(fuel)} percent`}
          />
          <span class="readout">{Math.round(fuel)}%{fuel < 12 ? ' · LOW' : ''}</span>
        </div>
      </div>

      <ul class="info-row" aria-label="Systems on">
        {info.map((t) => (
          <li key={t.id} class={['info-item', t.blinks ? 'blink' : '']} style={{ color: colorFor(palette, 'info', t.icon) }}>
            <TelltaleIcon name={t.icon} size={26} />
            <span>{t.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
});
