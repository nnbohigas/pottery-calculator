import { loadSettings } from './settings';

export const BASE_DEFAULTS = {
  pieceName: '',
  wetWeightKg: 0.6,
  clayCostPerKg: 4.50,
  wasteFactor: 15,
  glazeCost: 0.80,
  otherMaterials: 0,
  wheelHours: 0,
  trimmingHours: 0,
  glazingHours: 0,
  hourlyRate: 25,
  kilnKwh: 12,
  electricityRate: 0.25,
  piecesPerFiring: 8,
  tissue: 0.30,
  bubbleWrap: 0.25,
  bag: 0.15,
  box: 0.75,
  stickers: 0.10,
  includeOverhead: true,
  monthlyRent: 600,
  utilities: 150,
  insurance: 80,
  platformFees: 50,
  expectedMonthlyOutput: 40,
  targetMargin: 40,
  vatRate: 21,
};

export function getInitialFormData() {
  const saved = loadSettings();
  return saved ? { ...BASE_DEFAULTS, ...saved } : { ...BASE_DEFAULTS };
}
