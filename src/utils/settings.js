const SETTINGS_KEY = 'pottery_calculator_settings';

// Fields that represent studio/business constants — saved as defaults.
// Piece-specific fields (name, weight, hours, glazeCost) are intentionally excluded.
const SAVEABLE_FIELDS = [
  'clayCostPerKg', 'wasteFactor',
  'hourlyRate',
  'kilnKwh', 'electricityRate', 'piecesPerFiring',
  'tissue', 'bubbleWrap', 'box', 'stickers',
  'includeOverhead', 'monthlyRent', 'utilities', 'insurance', 'platformFees', 'expectedMonthlyOutput',
  'targetMargin',
];

export function loadSettings() {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveSettings(formData) {
  const settings = {};
  for (const key of SAVEABLE_FIELDS) {
    if (key in formData) settings[key] = formData[key];
  }
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  return settings;
}

export function clearSettings() {
  localStorage.removeItem(SETTINGS_KEY);
}
