import { calculatePricing } from '../domain/pricing/pricing.service';
import type { PricedProduct, ProductPricingInput } from '../domain/pricing/pricing.types';

const createdAt = new Date().toISOString();

function makeProduct(id: string, input: ProductPricingInput): PricedProduct {
  return {
    id,
    marketplace: input.marketplace,
    productName: input.productName,
    sku: input.sku,
    input,
    result: calculatePricing(input),
    createdAt,
    updatedAt: createdAt,
  };
}

export const mockProducts: PricedProduct[] = [
  makeProduct('product-ml-kit-cabos', {
    marketplace: 'mercado_livre',
    productName: 'Kit cabo USB-C reforcado',
    sku: 'ML-CABO-001',
    costPrice: 24,
    salePrice: 69.9,
    shippingCost: 12,
    packagingCost: 1.8,
    otherCosts: 2,
    commissionPercent: 16,
    fixedMarketplaceFee: 6,
    taxPercent: 6,
    financialFeePercent: 0,
    desiredMarginPercent: 22,
  }),
  makeProduct('product-shopee-organizador', {
    marketplace: 'shopee',
    productName: 'Organizador dobravel premium',
    sku: 'SHP-ORG-014',
    costPrice: 31,
    salePrice: 79.9,
    shippingCost: 9,
    packagingCost: 2.5,
    otherCosts: 1.2,
    commissionPercent: 14,
    fixedMarketplaceFee: 4,
    taxPercent: 6,
    financialFeePercent: 2,
    desiredMarginPercent: 20,
  }),
  makeProduct('product-amz-garrafa', {
    marketplace: 'amazon',
    productName: 'Garrafa termica 750ml',
    sku: 'AMZ-GAR-750',
    costPrice: 52,
    salePrice: 89.9,
    shippingCost: 14,
    packagingCost: 3,
    otherCosts: 2,
    commissionPercent: 15,
    fixedMarketplaceFee: 0,
    taxPercent: 6,
    financialFeePercent: 0,
    desiredMarginPercent: 18,
  }),
];
