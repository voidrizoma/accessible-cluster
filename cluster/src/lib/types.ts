export type Severity = 'critical' | 'warning' | 'info';
export type IsoColor = 'red' | 'amber' | 'green' | 'blue';

export interface Telltale {
  id: string;
  icon: string;
  isoColor: IsoColor;
  severity: Severity;
  title: string;
  action: string;
  blinks?: boolean;
}

export type VehicleState = Record<string, number | boolean | string>;

export type Palette = 'iso' | 'okabe';
export type Vision = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
