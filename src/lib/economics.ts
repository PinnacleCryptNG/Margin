import { CostBreakdown, EconomicsResult, DecisionType, ScopeChange, ProfitAutopsy } from './types';

/**
 * 10. MINIMUM PROFITABLE PRICE
 * Minimum profitable price formula: total_cost / (1 - minimum_margin / 100)
 */
export function minimumProfitablePrice(
  totalCost: number,
  minimumMarginPercent: number
): number {
  if (totalCost < 0) {
    throw new Error('totalCost cannot be negative');
  }
  if (minimumMarginPercent < 0 || minimumMarginPercent >= 100) {
    throw new Error('Invalid minimum margin percent (must be 0 <= margin < 100)');
  }
  const margin = minimumMarginPercent / 100;
  const price = totalCost / (1 - margin);
  return Math.round(price * 100) / 100;
}

/**
 * 9. THE ECONOMICS ENGINE
 * Pure deterministic economics calculation
 */
export function calculateJobEconomics(
  revenue: number,
  breakdown: CostBreakdown,
  minimumMarginPercent = 25
): EconomicsResult {
  const materials = Number(breakdown.materials) || 0;
  const labour = Number(breakdown.labour) || 0;
  const transport = Number(breakdown.transport) || 0;
  const suppliers = Number(breakdown.suppliers) || 0;
  const other = Number(breakdown.other) || 0;

  const totalCost = materials + labour + transport + suppliers + other;
  const profit = revenue - totalCost;
  const marginPercent = revenue > 0 ? (profit / revenue) * 100 : 0;
  const minPrice = totalCost > 0 ? minimumProfitablePrice(totalCost, minimumMarginPercent) : 0;

  // Suggested negotiation price targets a healthy 30% margin or minimum profitable price + buffer
  const targetNegotiationMargin = Math.max(minimumMarginPercent + 5, 28);
  const suggestedNegotiationPrice = totalCost > 0 ? minimumProfitablePrice(totalCost, targetNegotiationMargin) : revenue;

  return {
    revenue: Math.round(revenue * 100) / 100,
    materials: Math.round(materials * 100) / 100,
    labour: Math.round(labour * 100) / 100,
    transport: Math.round(transport * 100) / 100,
    suppliers: Math.round(suppliers * 100) / 100,
    other: Math.round(other * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    profit: Math.round(profit * 100) / 100,
    marginPercent: Math.round(marginPercent * 10) / 10,
    minimumProfitablePrice: minPrice,
    suggestedNegotiationPrice: Math.round(suggestedNegotiationPrice),
  };
}

/**
 * 11. DETERMINISTIC DECISION ENGINE
 * Evaluates basic decision before AI reasoning
 */
export function deterministicDecision(
  revenue: number,
  totalCost: number,
  minimumMargin: number,
  capacityAvailable: boolean
): { decision: DecisionType; marginPercent: number; minPrice: number } {
  const profit = revenue - totalCost;
  const marginPercent = revenue > 0 ? (profit / revenue) * 100 : 0;
  const minPrice = minimumProfitablePrice(totalCost, minimumMargin);

  if (!capacityAvailable) {
    return { decision: 'REJECT', marginPercent, minPrice };
  }
  if (marginPercent < minimumMargin) {
    return { decision: 'NEGOTIATE', marginPercent, minPrice };
  }
  return { decision: 'ACCEPT', marginPercent, minPrice };
}

/**
 * 18. SCOPE CHANGE ECONOMICS
 */
export function calculateScopeChange(
  additionalCost: CostBreakdown,
  targetMarginPercent = 25
): {
  totalIncrementalCost: number;
  minimumAcceptablePrice: number;
  recommendedPrice: number;
} {
  const totalIncrementalCost =
    (additionalCost.materials || 0) +
    (additionalCost.labour || 0) +
    (additionalCost.transport || 0) +
    (additionalCost.suppliers || 0) +
    (additionalCost.other || 0);

  const minimumAcceptablePrice = minimumProfitablePrice(totalIncrementalCost, targetMarginPercent);
  // Recommend pricing with a slight commercial markup to capture value and overhead
  const recommendedPrice = Math.ceil(minimumAcceptablePrice / 25) * 25; // rounded to clean multiple of 25

  return {
    totalIncrementalCost: Math.round(totalIncrementalCost * 100) / 100,
    minimumAcceptablePrice,
    recommendedPrice,
  };
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatPercent(val: number): string {
  const prefix = val > 0 ? '+' : '';
  return `${prefix}${val.toFixed(1)}%`;
}
