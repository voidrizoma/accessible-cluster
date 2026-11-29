// VSS Playground: streams simulated vehicle signals over WebSocket.
//
// Messages the server sends:
//   { type: 'state', state: { 'Vehicle.Speed': 48, ... }, scenario, paused }
//   { type: 'hello', scenarios: { city: { label, description }, ... } }
//
// Messages the server accepts:
//   { type: 'play', scenario: 'overheat' }
//   { type: 'pause', value: true }
//   { type: 'set', path: 'Vehicle.Speed', value: 80 }
//   { type: 'clear', path: 'Vehicle.Speed' }

import { WebSocketServer } from 'ws';
import { createSimulation, SCENARIOS } from '../engine/engine.js';

const PORT = Number(process.env.PORT ?? 8090);
const wss = new WebSocketServer({ port: PORT });

const sim = createSimulation({
  hz: 10,
  onUpdate(state, meta) {
    const message = JSON.stringify({ type: 'state', state, ...meta });
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(message);
    }
  },
});

wss.on('connection', (socket) => {
  const scenarios = Object.fromEntries(
    Object.entries(SCENARIOS).map(([key, s]) => [key, { label: s.label, description: s.description }]),
  );
  socket.send(JSON.stringify({ type: 'hello', scenarios }));

  socket.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    try {
      if (msg.type === 'play') sim.play(msg.scenario);
      else if (msg.type === 'pause') sim.pause(Boolean(msg.value));
      else if (msg.type === 'set') sim.set(msg.path, msg.value);
      else if (msg.type === 'clear') sim.clear(msg.path);
    } catch (error) {
      socket.send(JSON.stringify({ type: 'error', message: error.message }));
    }
  });
});

sim.start();
console.log(`VSS Playground streaming on ws://localhost:${PORT}`);
console.log(`Scenarios: ${Object.keys(SCENARIOS).join(', ')}`);
