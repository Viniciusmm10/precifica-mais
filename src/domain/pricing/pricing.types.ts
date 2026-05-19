export type MarketplaceType =
  | 'mercado_livre'
  | 'shopee'
  | 'amazon'
  | 'magalu'
  | 'other';

export type MarginStatus = 'healthy' | 'attention' | 'low' | 'negative';

export type PricingMode = 'manual_sale_price' | 'desired_margin';

export interface MarketplaceFeeConfig {
  id: string;
  marketplace: MarketplaceType;
  name: string;
  commissionPercent: number;
  fixedFee: number;
  taxPercent: number;
  financialFeePercent?: number;
  defaultShippingCost?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPricingInput {
  marketplace: MarketplaceType;
  productName: string;
  sku?: string;
  costPrice: number;
  salePrice: number;
  shippingCost: number;
  packagingCost: number;
  otherCosts: number;
  commissionPercent: number;
  fixedMarketplaceFee: number;
  taxPercent: number;
  financialFeePercent?: number;
  desiredMarginPercent?: number;
}

export interface ProductPricingResult {
  grossRevenue: number;
  effectiveSalePrice: number;
  pricingMode: PricingMode;
  productCost: number;
  marketplaceCommissionValue: number;
  fixedMarketplaceFee: number;
  taxValue: number;
  financialFeeValue: number;
  shippingCost: number;
  packagingCost: number;
  otherCosts: number;
  totalVariableCost: number;
  contributionMarginValue: number;
  contributionMarginPercent: number;
  estimatedProfit: number;
  suggestedPrice?: number;
  status: MarginStatus;
  warnings?: string[];
}

export interface PricedProduct {
  id: string;
  marketplace: MarketplaceType;
  productName: string;
  sku?: string;
  input: ProductPricingInput;
  result: ProductPricingResult;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
