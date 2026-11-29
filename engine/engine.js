import { DEFAULT_STATE } from './signals.js';
import { SCENARIOS } from './scenarios.js';

/**
 * Builds the full vehicle state for a scenario at time `t` (seconds).
 * Pure function: the same scenario and time always give the same state.
 */
export function stateAt(scenario, t) {
  const frames = scenario.keyframes;
  const duration = frames[frames.length - 1].t;
  const time = duration > 0 ? t % duration : 0;
  const state = { ...DEFAULT_STATE };

  // Apply every keyframe up to `time` (step values).
  for (const frame of frames) {
    if (frame.t > time) break;
    Object.assign(state, frame.set);
  }

  // Interpolate numbers toward the next keyframe that sets them.
  for (const path of Object.keys(state)) {
    if (typeof state[path] !== 'number') continue;
    const prev = lastFrameSetting(frames, path, time);
    const next = frames.find((f) => f.t > time && typeof f.set[path] === 'number');
    if (prev && next) {
      const ratio = (time - prev.t) / (next.t - prev.t);
      state[path] = prev.set[path] + (next.set[path] - prev.set[path]) * ratio;
    }
  }
  return state;
}

function lastFrameSetting(frames, path, time) {
  let found = null;
  for (const f of frames) {
    if (f.t > time) break;
    if (typeof f.set[path] === 'number') found = f;
  }
  return found;
}

/**
 * Runs a scenario over time and lets anyone override single signals,
 * the way a test bench would. Works the same in Node and in the browser.
 */
export function createSimulation({ onUpdate, hz = 10 } = {}) {
  let scenarioName = 'city';
  let startedAt = now();
  let paused = false;
  let pausedAt = 0;
  const overrides = {};
  let timer = null;

  function now() {
    return (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
  }

  function current() {
    const t = paused ? pausedAt : now() - startedAt;
    return { ...stateAt(SCENARIOS[scenarioName], t), ...overrides };
  }

  function emit() {
    onUpdate?.(current(), { scenario: scenarioName, paused });
  }

  return {
    start() {
      if (!timer) timer = setInterval(emit, 1000 / hz);
      emit();
    },
    stop() {
      clearInterval(timer);
      timer = null;
    },
    play(name) {
      if (!SCENARIOS[name]) throw new Error(`Unknown scenario: ${name}`);
      scenarioName = name;
      startedAt = now();
      paused = false;
      for (const key of Object.keys(overrides)) delete overrides[key];
      emit();
    },
    pause(value = true) {
      if (value && !paused) pausedAt = now() - startedAt;
      if (!value && paused) startedAt = now() - pausedAt;
      paused = value;
      emit();
    },
    set(path, value) {
      overrides[path] = value;
      emit();
    },
    clear(path) {
      delete overrides[path];
      emit();
    },
    get state() {
      return current();
    },
  };
}

export { SCENARIOS };
export { SIGNALS, DEFAULT_STATE } from './signals.js';
export { telltalesFor, SEVERITY_ORDER } from './rules.js';
