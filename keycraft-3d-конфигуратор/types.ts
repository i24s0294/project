export enum PartType {
  CASE = 'CASE',
  SWITCH = 'SWITCH',
  KEYCAP_ALPHA = 'KEYCAP_ALPHA',
  KEYCAP_MOD = 'KEYCAP_MOD',
  CABLE = 'CABLE'
}

export interface CaseOption {
  id: string;
  name: string;
  color: string;
  price: number;
  material: 'plastic' | 'aluminum' | 'polycarbonate';
}

export interface SwitchOption {
  id: string;
  name: string;
  type: 'Linear' | 'Tactile' | 'Clicky';
  color: string; // Stem color
  price: number;
  description: string;
}

export interface KeycapOption {
  id: string;
  name: string;
  color: string;
  textColor: string;
  price: number;
  profile: 'OEM' | 'Cherry' | 'SA';
}

export interface CableOption {
  id: string;
  name: string;
  color: string;
  price: number;
  type: 'Straight' | 'Coiled';
  connector: 'USB-C' | 'Micro-USB';
}

export interface KeyboardConfig {
  caseOption: CaseOption;
  switchOption: SwitchOption;
  keycapAlpha: KeycapOption;
  keycapMod: KeycapOption;
  cableOption: CableOption;
}

export interface CartItem extends KeyboardConfig {
  totalPrice: number;
}