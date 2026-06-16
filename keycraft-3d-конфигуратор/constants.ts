import { CaseOption, SwitchOption, KeycapOption, CableOption } from './types';

export const CASE_OPTIONS: CaseOption[] = [
  { id: 'c1', name: 'Матовый Черный', color: '#1a1a1a', price: 80, material: 'aluminum' },
  { id: 'c2', name: 'Лунный Белый', color: '#f0f0f0', price: 85, material: 'aluminum' },
  { id: 'c3', name: 'Кибер Синий', color: '#00a8cc', price: 90, material: 'aluminum' },
  { id: 'c4', name: 'Матовый Акрил', color: '#ffffff', price: 110, material: 'polycarbonate' },
  { id: 'c5', name: 'Розовое Золото', color: '#b76e79', price: 95, material: 'aluminum' },
];

export const SWITCH_OPTIONS: SwitchOption[] = [
  { id: 's1', name: 'Красные Линейные', type: 'Linear', color: '#ff4444', price: 30, description: 'Плавные и тихие' },
  { id: 's2', name: 'Синие Кликающие', type: 'Clicky', color: '#4444ff', price: 30, description: 'Громкие и тактильные' },
  { id: 's3', name: 'Коричневые Тактильные', type: 'Tactile', color: '#8b4513', price: 35, description: 'Тактильные без щелчка' },
  { id: 's4', name: 'Желтые Скоростные', type: 'Linear', color: '#ffff00', price: 45, description: 'Быстрое срабатывание' },
];

export const KEYCAP_OPTIONS: KeycapOption[] = [
  { id: 'k1', name: 'Угольный Серый', color: '#2d2d2d', textColor: '#ffffff', price: 40, profile: 'Cherry' },
  { id: 'k2', name: 'Арктический Белый', color: '#eeeeee', textColor: '#000000', price: 40, profile: 'Cherry' },
  { id: 'k3', name: 'Vaporwave', color: '#ff71ce', textColor: '#01cdfe', price: 55, profile: 'SA' },
  { id: 'k4', name: 'Матча', color: '#93c47d', textColor: '#ffffff', price: 45, profile: 'OEM' },
  { id: 'k5', name: 'Темно-синий', color: '#000080', textColor: '#ffd700', price: 45, profile: 'Cherry' },
  { id: 'k6', name: 'Рубиновый Красный', color: '#990000', textColor: '#ffffff', price: 45, profile: 'Cherry' },
  { id: 'k7', name: 'Электрик Фиолетовый', color: '#6600cc', textColor: '#00ff00', price: 60, profile: 'SA' },
];

export const CABLE_OPTIONS: CableOption[] = [
  { id: 'cb1', name: 'Черный (Coiled)', color: '#111111', price: 25, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb2', name: 'Белый (Coiled)', color: '#dddddd', price: 25, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb3', name: 'Токсик (Coiled)', color: '#39ff14', price: 30, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb4', name: 'Розовый (Coiled)', color: '#ff00cc', price: 30, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb5', name: 'Золотой (Straight)', color: '#d4af37', price: 20, type: 'Straight', connector: 'USB-C' },
  { id: 'cb6', name: 'Кибер (Coiled)', color: '#00f0ff', price: 30, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb7', name: 'Алый (Straight)', color: '#ff0000', price: 15, type: 'Straight', connector: 'Micro-USB' },
  { id: 'cb8', name: 'Лаванда (Coiled)', color: '#e6e6fa', price: 28, type: 'Coiled', connector: 'USB-C' },
  { id: 'cb9', name: 'Стелс (Straight)', color: '#444444', price: 15, type: 'Straight', connector: 'USB-C' },
  { id: 'cb10', name: 'Оранжевый (Straight)', color: '#ff8800', price: 15, type: 'Straight', connector: 'Micro-USB' },
];