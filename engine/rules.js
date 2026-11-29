import { SIGNALS as S } from './signals.js';

// Turns vehicle state into the telltales (warning lights) to show.
//
// Every telltale carries two answers:
// - `isoColor`: the fixed color a typical cluster uses (ISO 2575 convention:
//   red = danger, amber = caution, green = system on, blue = high beam).
//   It never changes with context.
// - `severity`: what the driver should do, judged in context. Used by the
//   accessible cluster, which encodes it with shape, text, position and sound,
//   not color alone.
//     critical = stop safely now
//     warning  = deal with it soon
//     info     = a system is on, nothing to do

export const SEVERITY_ORDER = { critical: 0, warning: 1, info: 2 };

const COOLANT_CRITICAL = 115; // Celsius
const COOLANT_WARNING = 108;
const MOVING = 5; // km/h

export function telltalesFor(state) {
  const speed = state[S.speed] ?? 0;
  const list = [];

  if (state[S.oilPressure] === 'WARNING') {
    list.push({
      id: 'oil', icon: 'oil', isoColor: 'red', severity: 'critical',
      title: 'Oil pressure low', action: 'Stop safely and turn off the engine',
    });
  }

  const coolant = state[S.coolantTemp] ?? 0;
  if (coolant >= COOLANT_CRITICAL) {
    list.push({
      id: 'coolant', icon: 'coolant', isoColor: 'red', severity: 'critical',
      title: 'Engine overheating', action: 'Stop safely and let the engine cool',
    });
  } else if (coolant >= COOLANT_WARNING) {
    list.push({
      id: 'coolant', icon: 'coolant', isoColor: 'red', severity: 'warning',
      title: 'Engine running hot', action: 'Reduce speed and watch the temperature',
    });
  }

  if (state[S.brakeFluidLow]) {
    list.push({
      id: 'brake', icon: 'brake', isoColor: 'red', severity: 'critical',
      title: 'Brake fluid low', action: 'Brakes may weaken. Stop safely',
    });
  }

  if (!state[S.driverBelted]) {
    list.push({
      id: 'belt', icon: 'belt', isoColor: 'red',
      severity: speed > MOVING ? 'critical' : 'warning',
      title: 'Seatbelt unbuckled', action: 'Fasten your seatbelt',
    });
  }

  if (state[S.parkingBrake]) {
    // The same light: harmless when parked, dangerous when moving.
    // A typical cluster shows it red either way.
    list.push({
      id: 'parking', icon: 'parking', isoColor: 'red',
      severity: speed > MOVING ? 'critical' : 'info',
      title: speed > MOVING ? 'Parking brake on while moving' : 'Parking brake on',
      action: speed > MOVING ? 'Release the parking brake' : '',
    });
  }

  if (state[S.absError]) {
    list.push({
      id: 'abs', icon: 'abs', isoColor: 'amber', severity: 'warning',
      title: 'ABS fault', action: 'Brakes work, without anti-lock. Service soon',
    });
  }

  if (state[S.escError]) {
    list.push({
      id: 'esc', icon: 'esc', isoColor: 'amber', severity: 'warning',
      title: 'Stability control fault', action: 'Drive gently. Service soon',
    });
  }

  if (state[S.tirePressureLow]) {
    list.push({
      id: 'tire', icon: 'tire', isoColor: 'amber', severity: 'warning',
      title: 'Low tire pressure', action: 'Check your tires at the next stop',
    });
  }

  if (state[S.fuelLow] || (state[S.fuelLevel] ?? 100) < 12) {
    list.push({
      id: 'fuel', icon: 'fuel', isoColor: 'amber', severity: 'warning',
      title: 'Low fuel', action: 'Refuel soon',
    });
  }

  if (state[S.highBeam]) {
    list.push({ id: 'highbeam', icon: 'highbeam', isoColor: 'blue', severity: 'info', title: 'High beams on', action: '' });
  }
  if (state[S.turnLeft]) {
    list.push({ id: 'left', icon: 'left', isoColor: 'green', severity: 'info', title: 'Turning left', action: '', blinks: true });
  }
  if (state[S.turnRight]) {
    list.push({ id: 'right', icon: 'right', isoColor: 'green', severity: 'info', title: 'Turning right', action: '', blinks: true });
  }

  return list.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}
