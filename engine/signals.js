// VSS signals used by the cluster.
// Paths verified against COVESA VSS main (commit 9dd09ad, Nov 2026):
// https://github.com/COVESA/vehicle_signal_specification
// Only public, standard paths. No vendor-specific signals.

export const SIGNALS = {
  speed: 'Vehicle.Speed', // float, km/h
  fuelLevel: 'Vehicle.Powertrain.FuelSystem.RelativeLevel', // uint8, percent
  fuelLow: 'Vehicle.Powertrain.FuelSystem.IsFuelLevelLow', // boolean
  coolantTemp: 'Vehicle.Powertrain.CombustionEngine.EngineCoolant.Temperature', // float, Celsius
  oilPressure: 'Vehicle.Powertrain.CombustionEngine.EngineOil.PressureStatus', // 'NORMAL' | 'WARNING' | ...
  brakeFluidLow: 'Vehicle.Chassis.Axle.Row1.Wheel.Left.Brake.IsFluidLevelLow', // boolean
  tirePressureLow: 'Vehicle.Chassis.Axle.Row1.Wheel.Left.Tire.IsPressureLow', // boolean
  parkingBrake: 'Vehicle.Chassis.ParkingBrake.IsEngaged', // boolean
  driverBelted: 'Vehicle.Cabin.Seat.Row1.DriverSide.IsBelted', // boolean
  absError: 'Vehicle.ADAS.ABS.IsError', // boolean
  escError: 'Vehicle.ADAS.ESC.IsError', // boolean
  highBeam: 'Vehicle.Body.Lights.Beam.High.IsOn', // boolean
  turnLeft: 'Vehicle.Body.Lights.DirectionIndicator.Left.IsSignaling', // boolean
  turnRight: 'Vehicle.Body.Lights.DirectionIndicator.Right.IsSignaling', // boolean
};

/** A calm, healthy car parked with the engine on. */
export const DEFAULT_STATE = {
  [SIGNALS.speed]: 0,
  [SIGNALS.fuelLevel]: 64,
  [SIGNALS.fuelLow]: false,
  [SIGNALS.coolantTemp]: 88,
  [SIGNALS.oilPressure]: 'NORMAL',
  [SIGNALS.brakeFluidLow]: false,
  [SIGNALS.tirePressureLow]: false,
  [SIGNALS.parkingBrake]: false,
  [SIGNALS.driverBelted]: true,
  [SIGNALS.absError]: false,
  [SIGNALS.escError]: false,
  [SIGNALS.highBeam]: false,
  [SIGNALS.turnLeft]: false,
  [SIGNALS.turnRight]: false,
};
