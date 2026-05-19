export function toDecimal(percent = 0): number {
  return percent / 100;
}

export function calculateMarketplaceCommission(
  salePrice: number,
  commissionPercent: number,
): number {
  return salePrice * toDecimal(commissionPercent);
}

export function calculateTaxValue(salePrice: number, taxPercent: number): number {
  return salePrice * toDecimal(taxPercent);
}

export function calculateContributionMarginValue(
  salePrice: number,
  totalVariableCost: number,
): number {
  return salePrice - totalVariableCost;
}

export function calculateContributionMarginPercent(
  contributionMarginValue: number,
  salePrice: number,
): number {
  if (salePrice <= 0) return 0;
  return (contributionMarginValue / salePrice) * 100;
}

export function calculateSuggestedPrice(
  fixedVariableCosts: number,
  commissionPercent: number,
  taxPercent: number,
  financialFeePercent = 0,
  desiredMarginPercent = 0,
): number | undefined {
  const variableRate =
    toDecimal(commissionPercent) +
    toDecimal(taxPercent) +
    toDecimal(financialFeePercent) +
    toDecimal(desiredMarginPercent);

  const denominator = 1 - variableRate;

  if (fixedVariableCosts <= 0 || denominator <= 0) return undefined;

  return fixedVariableCosts / denominator;
}

export function calculatePercentageRates(
  commissionPercent: number,
  taxPercent: number,
  financialFeePercent = 0,
): number {
  return toDecimal(commissionPercent) + toDecimal(taxPercent) + toDecimal(financialFeePercent);
}
