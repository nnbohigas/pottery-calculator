const STORAGE_KEY = 'pottery_calculator_pieces';

export function getSavedPieces() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function savePiece(formData, result) {
  const existing = getSavedPieces();
  const piece = {
    id: Date.now().toString(),
    savedAt: new Date().toISOString(),
    name: formData.pieceName?.trim() || 'Unnamed Piece',
    inputs: { ...formData },
    result: {
      breakdown: result.breakdown,
      prices: result.prices,
      laborHours: result.laborHours,
      weights: result.weights,
    },
  };
  const updated = [piece, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deletePiece(id) {
  const updated = getSavedPieces().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function getTimeSuggestions(pieceName, savedPieces) {
  if (!pieceName?.trim() || savedPieces.length === 0) return null;
  const normalized = pieceName.toLowerCase().trim();
  const matches = savedPieces.filter(p => p.name.toLowerCase().trim() === normalized);
  if (matches.length === 0) return null;

  const count = matches.length;
  const avgWheel = matches.reduce((sum, p) => sum + (p.inputs.wheelHours || 0), 0) / count;
  const avgTrimming = matches.reduce((sum, p) => sum + (p.inputs.trimmingHours || 0), 0) / count;
  const avgGlazing = matches.reduce((sum, p) => sum + (p.inputs.glazingHours || 0), 0) / count;

  return {
    count,
    avgWheel: parseFloat(avgWheel.toFixed(2)),
    avgTrimming: parseFloat(avgTrimming.toFixed(2)),
    avgGlazing: parseFloat(avgGlazing.toFixed(2)),
    avgTotal: parseFloat((avgWheel + avgTrimming + avgGlazing).toFixed(2)),
  };
}
