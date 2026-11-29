import { SIGNALS as S } from './signals.js';

// Each scenario is a list of keyframes. `t` is in seconds.
// Numbers interpolate between keyframes; booleans and strings switch at the keyframe.
// Scenarios loop when they reach the last keyframe.

export const SCENARIOS = {
  city: {
    label: 'City drive',
    description: 'Normal driving: a turn, a stop, the parking brake while parked. Nothing is wrong.',
    keyframes: [
      { t: 0, set: { [S.speed]: 0, [S.parkingBrake]: true } },
      { t: 2, set: { [S.parkingBrake]: false } },
      { t: 8, set: { [S.speed]: 48 } },
      { t: 11, set: { [S.turnLeft]: true } },
      { t: 13, set: { [S.speed]: 22 } },
      { t: 15, set: { [S.turnLeft]: false } },
      { t: 20, set: { [S.speed]: 52 } },
      { t: 26, set: { [S.speed]: 0 } },
      { t: 27, set: { [S.parkingBrake]: true } },
      { t: 30, set: {} },
    ],
  },
  overheat: {
    label: 'Engine overheating',
    description: 'On the highway the engine starts to overheat while the fuel runs low. One problem is urgent; the other can wait.',
    keyframes: [
      { t: 0, set: { [S.speed]: 96, [S.coolantTemp]: 90, [S.fuelLevel]: 18, [S.fuelLow]: false } },
      { t: 6, set: { [S.fuelLevel]: 11, [S.fuelLow]: true } },
      { t: 8, set: { [S.coolantTemp]: 96 } },
      { t: 22, set: { [S.coolantTemp]: 124, [S.speed]: 100 } },
      { t: 30, set: { [S.speed]: 0, [S.coolantTemp]: 121 } },
      { t: 34, set: {} },
    ],
  },
  oil: {
    label: 'Oil pressure + ABS fault',
    description: 'Two faults at once: losing oil pressure (stop now) and an ABS fault (service soon). Can you tell which is which?',
    keyframes: [
      { t: 0, set: { [S.speed]: 78 } },
      { t: 4, set: { [S.absError]: true } },
      { t: 9, set: { [S.oilPressure]: 'WARNING' } },
      { t: 20, set: { [S.speed]: 30 } },
      { t: 26, set: { [S.speed]: 0 } },
      { t: 30, set: {} },
    ],
  },
  parkingBrake: {
    label: 'Driving with the parking brake on',
    description: 'The same light means "fine" when parked and "danger" when moving. Its color never changes in a typical cluster.',
    keyframes: [
      { t: 0, set: { [S.speed]: 0, [S.parkingBrake]: true } },
      { t: 5, set: { [S.speed]: 0 } },
      { t: 12, set: { [S.speed]: 34 } },
      { t: 18, set: { [S.speed]: 34 } },
      { t: 20, set: { [S.parkingBrake]: false } },
      { t: 24, set: { [S.speed]: 40 } },
      { t: 26, set: {} },
    ],
  },
  night: {
    label: 'Night highway, low tire',
    description: 'High beams on, a slow leak in one tire and an unbuckled seatbelt at speed.',
    keyframes: [
      { t: 0, set: { [S.speed]: 88, [S.highBeam]: true, [S.driverBelted]: true } },
      { t: 5, set: { [S.tirePressureLow]: true } },
      { t: 10, set: { [S.driverBelted]: false } },
      { t: 18, set: { [S.driverBelted]: true, [S.turnRight]: true } },
      { t: 21, set: { [S.turnRight]: false, [S.speed]: 70 } },
      { t: 26, set: {} },
    ],
  },
};
