import { calculatePiecePrice } from './calculations.js';

/**
 * Test the calculations with the sample piece: Tassa Desfeta
 * Expected total cost: ~€64
 * Expected fair price (40%): ~€90
 */
export function testSamplePiece() {
  const samplePiece = {
    wetWeightKg: 0.6,
    clayCostPerKg: 4.50,
    wasteFactor: 15,
    glazeCost: 0.80,
    otherMaterials: 0,
    wheelHours: 0.75,
    trimmingHours: 0.25,
    glazingHours: 0.50,
    hourlyRate: 25,
    kilnKwh: 12,
    electricityRate: 0.25,
    piecesPerFiring: 8,
    tissue: 0.30,
    bubbleWrap: 0.25,
    box: 0.75,
    stickers: 0.10,
    includeOverhead: true,
    monthlyRent: 600,
    utilities: 150,
    insurance: 80,
    platformFees: 50,
    expectedMonthlyOutput: 40
  };
  
  const result = calculatePiecePrice(samplePiece);
  
  console.log('=== TASSA DESFETA TEST RESULTS ===\n');
  console.log('Cost Breakdown:');
  console.log(`  Materials: €${result.breakdown.materials}`);
  console.log(`  Labor: €${result.breakdown.labor}`);
  console.log(`  Kiln: €${result.breakdown.kiln}`);
  console.log(`  Packaging: €${result.breakdown.packaging}`);
  console.log(`  Overhead: €${result.breakdown.overhead}`);
  console.log(`  --------------------------------`);
  console.log(`  TOTAL COST: €${result.breakdown.totalCost}`);
  console.log('');
  console.log('Recommended Prices:');
  console.log(`  Minimum (0%): €${result.prices.minimumPrice}`);
  console.log(`  Fair (40%): €${result.prices.fairPrice}`);
  console.log(`  Market (70%): €${result.prices.marketPrice}`);
  console.log(`  Luxury (150%): €${result.prices.luxuryPrice}`);
  console.log('');
  console.log('Weights:');
  console.log(`  Wet: ${result.weights.wetWeight} kg`);
  console.log(`  Fired: ${result.weights.firedWeight} kg`);
  console.log(`  Packaged: ${result.weights.packagedWeight} kg`);
  console.log('');
  console.log('Shipping Costs:');
  console.log(`  Spain: €${result.shipping.spain}`);
  console.log(`  EU: €${result.shipping.eu}`);
  console.log(`  International: €${result.shipping.international}`);
  console.log('');
  console.log('✅ Expected total cost: ~€64');
  console.log('✅ Expected fair price: ~€90');
  
  return result;
}