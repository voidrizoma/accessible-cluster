// Connects the cluster to vehicle data.
// 1. Tries the VSS Playground simulator over WebSocket (npm start in /simulator).
// 2. If it isn't running, runs the same engine inside the browser,
//    so the demo also works as a static site.

import { createSimulation, SCENARIOS, SIGNALS, telltalesFor } from '../../../engine/engine.js';
import type { Telltale, VehicleState } from './types';

export { SCENARIOS, SIGNALS };

export const SIMULATOR_URL = 'ws://localhost:8090';

export interface VehicleSource {
  mode: 'simulator' | 'local';
  play(name: string): void;
  pause(value: boolean): void;
  set(path: string, value: number | boolean | string): void;
  clear(path: string): void;
  stop(): void;
}

type Listener = (state: VehicleState, meta: { scenario: string; paused: boolean }) => void;

export function connectVehicle(onUpdate: Listener, onMode: (mode: VehicleSource['mode']) => void): VehicleSource {
  let socket: WebSocket | null = null;
  let local: ReturnType<typeof createSimulation> | null = null;
  let mode: VehicleSource['mode'] = 'local';

  const startLocal = () => {
    if (local) return;
    mode = 'local';
    local = createSimulation({ onUpdate, hz: 10 });
    local.start();
    onMode('local');
  };

  const send = (msg: object) => {
    if (mode === 'simulator' && socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(msg));
  };

  try {
    socket = new WebSocket(SIMULATOR_URL);
    const fallback = setTimeout(() => {
      socket?.close();
      startLocal();
    }, 800);
    socket.onopen = () => {
      clearTimeout(fallback);
      mode = 'simulator';
      onMode('simulator');
    };
    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === 'state') onUpdate(msg.state, { scenario: msg.scenario, paused: msg.paused });
    };
    socket.onerror = () => {
      clearTimeout(fallback);
      startLocal();
    };
  } catch {
    startLocal();
  }

  return {
    get mode() {
      return mode;
    },
    play: (name) => (mode === 'simulator' ? send({ type: 'play', scenario: name }) : local?.play(name)),
    pause: (value) => (mode === 'simulator' ? send({ type: 'pause', value }) : local?.pause(value)),
    set: (path, value) => (mode === 'simulator' ? send({ type: 'set', path, value }) : local?.set(path, value)),
    clear: (path) => (mode === 'simulator' ? send({ type: 'clear', path }) : local?.clear(path)),
    stop: () => {
      socket?.close();
      local?.stop();
    },
  };
}

export function getTelltales(state: VehicleState): Telltale[] {
  return telltalesFor(state) as Telltale[];
}
