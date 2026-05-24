/**
 * Pottery Pricing Calculator - Core Calculations
 * All formulas for materials, labor, kiln, overhead, and pricing
 */

// CONSTANTS
const DRY_SHRINKAGE = 0.15;  // 15% water loss during drying
const FIRING_SHRINKAGE = 0.10;  // 10% shrinkage during firing
const TOTAL_SHRINKAGE = 0.23;  // Combined: ~23% total shrinkage

/**
 * Calculate fired weight from wet weight
 * Wet clay loses ~23% of its weight through drying and firing
 */
export function calculateFiredWeight(wetWeightKg) {
  return wetWeightKg * (1 - TOTAL_SHRINKAGE);
}

/**
 * Calculate material costs
 * Includes clay (minus waste), glaze, and other materials
 */
export function calculateMaterialCosts(wetWeightKg, clayCostPerKg, wasteFactor, glazeCost, otherMaterials = 0) {
  const wasteAmount = wetWeightKg * (wasteFactor / 100);
  const usableClayKg = wetWeightKg - wasteAmount;
  const clayMaterialCost = usableClayKg * clayCostPerKg;
  
  return {
    clayMaterialCost: parseFloat(clayMaterialCost.toFixed(2)),
    glazeCost: parseFloat(glazeCost.toFixed(2)),
    otherMaterials: parseFloat(otherMaterials.toFixed(2)),
    total: parseFloat((clayMaterialCost + glazeCost + otherMaterials).toFixed(2))
  };
}

/**
 * Calculate labor costs
 * Sum all time spent and multiply by hourly rate
 */
export function calculateLaborCost(wheelHours, trimmingHours, glazingHours, hourlyRate) {
  const totalHours = wheelHours + trimmingHours + glazingHours;
  const laborCost = totalHours * hourlyRate;
  
  return {
    totalHours: parseFloat(totalHours.toFixed(2)),
    laborCost: parseFloat(laborCost.toFixed(2))
  };
}

/**
 * Calculate per-piece kiln cost
 * Total firing cost divided by number of pieces in the batch
 */
export function calculateKilnCost(kilnKwh, electricityRate, piecesPerFiring) {
  if (piecesPerFiring === 0) return 0;
  
  const totalKilnCost = kilnKwh * electricityRate;
  const perPieceCost = totalKilnCost / piecesPerFiring;
  
  return parseFloat(perPieceCost.toFixed(2));
}

/**
 * Calculate packaging costs
 * Sum of all packaging materials
 */
export function calculatePackagingCost(tissue, bubbleWrap, bag, box, stickers) {
  const total = tissue + bubbleWrap + bag + box + stickers;
  return parseFloat(total.toFixed(2));
}

/**
 * Calculate per-piece overhead allocation
 * Monthly business expenses divided by expected monthly output
 */
export function calculateOverhead(monthlyRent, utilities, insurance, platformFees, expectedMonthlyOutput) {
  if (expectedMonthlyOutput === 0) return 0;
  
  const monthlyTotal = monthlyRent + utilities + insurance + platformFees;
  const perPieceOverhead = monthlyTotal / expectedMonthlyOutput;
  
  return parseFloat(perPieceOverhead.toFixed(2));
}

/**
 * Calculate total production cost
 * Sum of all cost categories
 */
export function calculateTotalCost(materialCost, laborCost, kilnCost, packagingCost, overheadCost) {
  const total = materialCost + laborCost + kilnCost + packagingCost + overheadCost;
  return parseFloat(total.toFixed(2));
}

/**
 * Calculate recommended prices at different margin tiers
 * Returns 4 pricing strategies from break-even to luxury
 */
export function calculateRecommendedPrices(totalCost) {
  return {
    minimumPrice: parseFloat(totalCost.toFixed(2)),  // 0% margin (break-even)
    fairPrice: parseFloat((totalCost * 1.40).toFixed(2)),  // 40% margin
    marketPrice: parseFloat((totalCost * 1.70).toFixed(2)),  // 70% margin
    luxuryPrice: parseFloat((totalCost * 2.50).toFixed(2))  // 150% margin
  };
}

/**
 * Calculate shipping cost based on weight and zone
 * Returns cost in EUR
 */
export function calculateShippingCost(packagedWeightKg, zone) {
  const rates = {
    spain: [
      { maxWeight: 0.5, cost: 5 },
      { maxWeight: 1.0, cost: 8 },
      { maxWeight: 2.0, cost: 12 },
      { maxWeight: Infinity, cost: 18 }
    ],
    eu: [
      { maxWeight: 0.5, cost: 12 },
      { maxWeight: 1.0, cost: 15 },
      { maxWeight: 2.0, cost: 20 },
      { maxWeight: Infinity, cost: 28 }
    ],
    international: [
      { maxWeight: 0.5, cost: 25 },
      { maxWeight: 1.0, cost: 35 },
      { maxWeight: 2.0, cost: 50 },
      { maxWeight: Infinity, cost: 70 }
    ]
  };
  
  const zoneRates = rates[zone.toLowerCase()] || rates.spain;
  
  for (const rate of zoneRates) {
    if (packagedWeightKg <= rate.maxWeight) {
      return rate.cost;
    }
  }
  
  return zoneRates[zoneRates.length - 1].cost;
}

/**
 * Master calculation function
 * Takes all inputs and returns complete cost breakdown
 */
export function calculatePiecePrice(inputs) {
  // 1. Material costs
  const materials = calculateMaterialCosts(
    inputs.wetWeightKg,
    inputs.clayCostPerKg,
    inputs.wasteFactor,
    inputs.glazeCost,
    inputs.otherMaterials
  );
  
  // 2. Labor costs
  const labor = calculateLaborCost(
    inputs.wheelHours,
    inputs.trimmingHours,
    inputs.glazingHours,
    inputs.hourlyRate
  );
  
  // 3. Kiln cost
  const kilnCost = calculateKilnCost(
    inputs.kilnKwh,
    inputs.electricityRate,
    inputs.piecesPerFiring
  );
  
  // 4. Packaging cost
  const packagingCost = calculatePackagingCost(
    inputs.tissue,
    inputs.bubbleWrap,
    inputs.bag ?? 0,
    inputs.box,
    inputs.stickers
  );
  
  // 5. Overhead (if enabled)
  const overheadCost = inputs.includeOverhead ? calculateOverhead(
    inputs.monthlyRent,
    inputs.utilities,
    inputs.insurance,
    inputs.platformFees,
    inputs.expectedMonthlyOutput
  ) : 0;
  
  // 6. Total cost
  const totalCost = calculateTotalCost(
    materials.total,
    labor.laborCost,
    kilnCost,
    packagingCost,
    overheadCost
  );
  
  // 7. Recommended prices
  const prices = calculateRecommendedPrices(totalCost);

  // 8. VAT-inclusive prices
  const vatRate = inputs.vatRate ?? 21;
  const vatMultiplier = 1 + vatRate / 100;
  const pricesWithVat = {
    minimumPrice: parseFloat((prices.minimumPrice * vatMultiplier).toFixed(2)),
    fairPrice: parseFloat((prices.fairPrice * vatMultiplier).toFixed(2)),
    marketPrice: parseFloat((prices.marketPrice * vatMultiplier).toFixed(2)),
    luxuryPrice: parseFloat((prices.luxuryPrice * vatMultiplier).toFixed(2)),
  };

  // 9. Weight calculations
  const firedWeight = calculateFiredWeight(inputs.wetWeightKg);
  const packagedWeight = firedWeight + 0.20;  // ~200g packaging material

  // 10. Shipping costs
  const shippingCosts = {
    spain: calculateShippingCost(packagedWeight, 'spain'),
    eu: calculateShippingCost(packagedWeight, 'eu'),
    international: calculateShippingCost(packagedWeight, 'international')
  };

  return {
    breakdown: {
      materials: materials.total,
      labor: labor.laborCost,
      kiln: kilnCost,
      packaging: packagingCost,
      overhead: overheadCost,
      totalCost
    },
    prices,
    pricesWithVat,
    vatRate,
    weights: {
      wetWeight: inputs.wetWeightKg,
      firedWeight: parseFloat(firedWeight.toFixed(2)),
      packagedWeight: parseFloat(packagedWeight.toFixed(2))
    },
    shipping: shippingCosts,
    laborHours: labor.totalHours
  };
}