import { component$, noSerialize, useSignal, useStore, useVisibleTask$, type NoSerialize } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { TypicalCluster } from '~/components/cluster/typical/typical-cluster';
import { AccessibleCluster } from '~/components/cluster/accessible/accessible-cluster';
import { enableAudio } from '~/components/cluster/accessible/sound';
import { CvdFilters } from '~/components/cvd-filters';
import { SCENARIOS, SIGNALS, connectVehicle, getTelltales, type VehicleSource } from '~/lib/vehicle';
import type { Palette, VehicleState, Vision } from '~/lib/types';

const VISIONS: { value: Vision; label: string }[] = [
  { value: 'none', label: 'Typical vision' },
  { value: 'protanopia', label: 'Protanopia (no red cones)' },
  { value: 'deuteranopia', label: 'Deuteranopia (no green cones)' },
  { value: 'tritanopia', label: 'Tritanopia (no blue cones)' },
];

const FAULTS = [
  { label: 'Oil pressure', path: SIGNALS.oilPressure, on: 'WARNING' },
  { label: 'Brake fluid low', path: SIGNALS.brakeFluidLow, on: true },
  { label: 'ABS fault', path: SIGNALS.absError, on: true },
  { label: 'Low tire pressure', path: SIGNALS.tirePressureLow, on: true },
  { label: 'Seatbelt off', path: SIGNALS.driverBelted, on: false },
  { label: 'Parking brake', path: SIGNALS.parkingBrake, on: true },
] as const;

export default component$(() => {
  const store = useStore({
    vehicle: {} as VehicleState,
    scenario: 'city',
    paused: false,
    mode: 'local' as VehicleSource['mode'],
    vision: 'none' as Vision,
    palette: 'iso' as Palette,
    sound: false,
    overrides: {} as Record<string, boolean>,
    speedOverride: null as number | null,
  });
  const source = useSignal<NoSerialize<VehicleSource>>();

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(({ cleanup }) => {
    const vehicle = connectVehicle(
      (state, meta) => {
        store.vehicle = state;
        store.scenario = meta.scenario;
        store.paused = meta.paused;
      },
      (mode) => (store.mode = mode),
    );
    source.value = noSerialize(vehicle);
    cleanup(() => vehicle.stop());
  });

  const telltales = getTelltales(store.vehicle);
  const scenario = SCENARIOS[store.scenario as keyof typeof SCENARIOS];

  return (
    <main class="page">
      <CvdFilters />
      <header class="intro">
        <p class="eyebrow">Concept · VSS Playground</p>
        <h1>How expensive is an accessible dashboard?</h1>
        <p class="lede">
          The same vehicle data, two clusters. The first relies on color alone. The second encodes urgency with shape,
          position, text and sound. Switch the vision simulation to see what a color-blind driver sees.
        </p>
      </header>

      <section class="controls" aria-label="Controls">
        <fieldset>
          <legend>Scenario</legend>
          <div class="chips">
            {Object.entries(SCENARIOS).map(([key, s]) => (
              <button
                key={key}
                type="button"
                class={['chip', store.scenario === key ? 'chip-on' : '']}
                aria-pressed={store.scenario === key}
                onClick$={() => {
                  store.overrides = {};
                  store.speedOverride = null;
                  source.value?.play(key);
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p class="hint">{scenario?.description}</p>
          <button type="button" class="chip" onClick$={() => source.value?.pause(!store.paused)}>
            {store.paused ? 'Resume' : 'Pause'}
          </button>
        </fieldset>

        <fieldset>
          <legend>Vision simulation</legend>
          <div class="chips">
            {VISIONS.map((v) => (
              <button
                key={v.value}
                type="button"
                class={['chip', store.vision === v.value ? 'chip-on' : '']}
                aria-pressed={store.vision === v.value}
                onClick$={() => (store.vision = v.value)}
              >
                {v.label}
              </button>
            ))}
          </div>
          <label class="field">
            Accessible palette
            <select value={store.palette} onChange$={(_, el) => (store.palette = el.value as Palette)}>
              <option value="iso">ISO colors</option>
              <option value="okabe">Okabe–Ito (color-blind safe)</option>
            </select>
          </label>
          <label class="field check">
            <input
              type="checkbox"
              checked={store.sound}
              onChange$={(_, el) => {
                if (el.checked) enableAudio();
                store.sound = el.checked;
              }}
            />
            Sound cues
          </label>
        </fieldset>

        <fieldset>
          <legend>Test bench</legend>
          <label class="field">
            Speed: {Math.round(Number(store.vehicle[SIGNALS.speed] ?? 0))} km/h
            <input
              type="range" min="0" max="160" step="1"
              value={Math.round(Number(store.vehicle[SIGNALS.speed] ?? 0))}
              onInput$={(_, el) => {
                store.speedOverride = Number(el.value);
                source.value?.set(SIGNALS.speed, Number(el.value));
              }}
            />
          </label>
          {store.speedOverride !== null && (
            <button type="button" class="chip" onClick$={() => { store.speedOverride = null; source.value?.clear(SIGNALS.speed); }}>
              Let the scenario drive
            </button>
          )}
          <div class="checks">
            {FAULTS.map((f) => (
              <label key={f.path} class="field check">
                <input
                  type="checkbox"
                  checked={Boolean(store.overrides[f.path])}
                  onChange$={(_, el) => {
                    store.overrides = { ...store.overrides, [f.path]: el.checked };
                    if (el.checked) source.value?.set(f.path, f.on);
                    else source.value?.clear(f.path);
                  }}
                />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>

        <p class="status">
          Data: {store.mode === 'simulator' ? 'VSS Playground simulator (ws://localhost:8090)' : 'in-browser engine'}
        </p>
      </section>

      <div class="stage" style={{ filter: store.vision === 'none' ? 'none' : `url(#cvd-${store.vision})` }}>
        <div class="stage-item">
          <h2>Typical <span>color only</span></h2>
          <TypicalCluster state={store.vehicle} telltales={telltales} />
        </div>
        <div class="stage-item">
          <h2>Accessible <span>shape · position · text · sound</span></h2>
          <AccessibleCluster state={store.vehicle} telltales={telltales} palette={store.palette} sound={store.sound} />
        </div>
      </div>

      <footer class="foot">
        Independent concept. Signals follow the public COVESA Vehicle Signal Specification. Icons drawn from scratch.
      </footer>
    </main>
  );
});

export const head: DocumentHead = {
  title: 'How expensive is an accessible dashboard?',
  meta: [{ name: 'description', content: 'A typical and an accessible instrument cluster, side by side, with color-blindness simulation.' }],
};
