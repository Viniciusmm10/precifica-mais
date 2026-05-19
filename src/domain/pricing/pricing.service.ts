import {
  calculatePercentageRates,
  calculateContributionMarginPercent,
  calculateContributionMarginValue,
  calculateMarketplaceCommission,
  calculateSuggestedPrice,
  calculateTaxValue,
} from './pricing.formulas';
import { getMarginStatus } from './pricing.rules';
import type { ProductPricingInput, ProductPricingResult } from './pricing.types';

export { getMarginStatus } from './pricing.rules';
export {
  calculatePercentageRates,
  calculateContributionMarginPercent,
  calculateContributionMarginValue,
  calculateMarketplaceCommission,
  calculateSuggestedPrice,
  calculateTaxValue,
} from './pricing.formulas';

const missingPriceOrMarginMessage =
  'Informe o preco que pretende vender ou a margem desejada para calcular automaticamente o preco sugerido.';

const invalidSuggestedPriceMessage =
  'Nao foi possivel calcular o preco sugerido. Verifique se a soma das taxas e da margem desejada nao chega a 100%.';

function clampNonNegative(value: number | undefined, label: string, warnings: string[]): number {
  const normalizedValue = Number.isFinite(value) ? Number(value) : 0;

  if (normalizedValue < 0) {
    warnings.push(`${label} nao pode ser negativo. O valor foi considerado como R$ 0,00.`);
    return 0;
  }

  return normalizedValue;
}

function clampPercent(value: number | undefined, label: string, warnings: string[]): number {
  const normalizedValue = Number.isFinite(value) ? Number(value) : 0;

  if (normalizedValue < 0) {
    warnings.push(`${label} nao pode ser negativo. O valor foi considerado como 0%.`);
    return 0;
  }

  return normalizedValue;
}

export function calculateTotalVariableCost(params: {
  costPrice: number;
  marketplaceCommissionValue: number;
  fixedMarketplaceFee: number;
  taxValue: number;
  financialFeeValue: number;
  shippingCost: number;
  packagingCost: number;
  otherCosts: number;
}): number {
  return (
    params.costPrice +
    params.marketplaceCommissionValue +
    params.fixedMarketplaceFee +
    params.taxValue +
    params.financialFeeValue +
    params.shippingCost +
    params.packagingCost +
    params.otherCosts
  );
}

export function calculatePricing(input: ProductPricingInput): ProductPricingResult {
  const warnings: string[] = [];
  const costPrice = clampNonNegative(input.costPrice, 'Custo do produto', warnings);
  const salePrice = clampNonNegative(input.salePrice, 'Preço Final do Produto', warnings);
  const fixedMarketplaceFee = clampNonNegative(
    input.fixedMarketplaceFee,
    'Taxa fixa',
    warnings,
  );
  const shippingCost = clampNonNegative(input.shippingCost, 'Frete', warnings);
  const packagingCost = clampNonNegative(input.packagingCost, 'Embalagem', warnings);
  const otherCosts = clampNonNegative(input.otherCosts, 'Outros custos', warnings);
  const commissionPercent = clampPercent(
    input.commissionPercent,
    'Comissao marketplace',
    warnings,
  );
  const taxPercent = clampPercent(input.taxPercent, 'Imposto', warnings);
  const financialFeePercent = clampPercent(
    input.financialFeePercent ?? 0,
    'Taxa financeira',
    warnings,
  );
  const desiredMarginPercent = clampPercent(
    input.desiredMarginPercent ?? 0,
    'Margem desejada',
    warnings,
  );
  const hasManualSalePrice = salePrice > 0;
  const hasDesiredMargin = desiredMarginPercent > 0;
  const fixedVariableCosts =
    costPrice + fixedMarketplaceFee + shippingCost + packagingCost + otherCosts;
  const percentageRates = calculatePercentageRates(
    commissionPercent,
    taxPercent,
    financialFeePercent,
  );

  let suggestedPrice: number | undefined;
  let effectiveSalePrice = salePrice;

  if (!hasManualSalePrice) {
    if (!hasDesiredMargin) {
      warnings.push(missingPriceOrMarginMessage);
    } else if (percentageRates + desiredMarginPercent / 100 >= 1) {
      warnings.push(invalidSuggestedPriceMessage);
    } else {
      suggestedPrice = calculateSuggestedPrice(
        fixedVariableCosts,
        commissionPercent,
        taxPercent,
        financialFeePercent,
        desiredMarginPercent,
      );

      if (!suggestedPrice || !Number.isFinite(suggestedPrice)) {
        warnings.push(invalidSuggestedPriceMessage);
      } else {
        effectiveSalePrice = suggestedPrice;
      }
    }
  } else if (hasDesiredMargin) {
    suggestedPrice = calculateSuggestedPrice(
      fixedVariableCosts,
      commissionPercent,
      taxPercent,
      financialFeePercent,
      desiredMarginPercent,
    );

    if (percentageRates + desiredMarginPercent / 100 >= 1) {
      warnings.push(invalidSuggestedPriceMessage);
    }
  }

  const marketplaceCommissionValue = calculateMarketplaceCommission(
    effectiveSalePrice,
    commissionPercent,
  );
  const taxValue = calculateTaxValue(effectiveSalePrice, taxPercent);
  const financialFeeValue = calculateTaxValue(effectiveSalePrice, financialFeePercent);
  const totalVariableCost = calculateTotalVariableCost({
    costPrice,
    marketplaceCommissionValue,
    fixedMarketplaceFee,
    taxValue,
    financialFeeValue,
    shippingCost,
    packagingCost,
    otherCosts,
  });
  const canCalculateMargin = effectiveSalePrice > 0;
  const contributionMarginValue = canCalculateMargin
    ? calculateContributionMarginValue(effectiveSalePrice, totalVariableCost)
    : 0;
  const contributionMarginPercent = canCalculateMargin
    ? calculateContributionMarginPercent(contributionMarginValue, effectiveSalePrice)
    : 0;

  return {
    grossRevenue: effectiveSalePrice,
    effectiveSalePrice,
    pricingMode: hasManualSalePrice ? 'manual_sale_price' : 'desired_margin',
    productCost: costPrice,
    marketplaceCommissionValue,
    fixedMarketplaceFee,
    taxValue,
    financialFeeValue,
    shippingCost,
    packagingCost,
    otherCosts,
    totalVariableCost,
    contributionMarginValue,
    contributionMarginPercent,
    estimatedProfit: contributionMarginValue,
    suggestedPrice,
    status: getMarginStatus(contributionMarginPercent),
    warnings,
  };
}
