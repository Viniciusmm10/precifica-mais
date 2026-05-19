import { useState } from 'react';
import type {
  MarketplaceFeeConfig,
  PricedProduct,
  ProductPricingInput,
} from '../domain/pricing/pricing.types';
import { PageHeader } from '../components/layout/PageHeader';
import { PricingResultPanel } from '../components/pricing/PricingResultPanel';
import { QuickPricerForm } from '../components/pricing/QuickPricerForm';
import { usePricingCalculator } from '../hooks/usePricingCalculator';

interface PricingPageProps {
  marketplaces: MarketplaceFeeConfig[];
  onSaveProduct: (product: PricedProduct) => void;
}

function createInitialInput(marketplaces: MarketplaceFeeConfig[]): ProductPricingInput {
  const firstMarketplace = marketplaces[0];

  return {
    marketplace: firstMarketplace?.marketplace ?? 'mercado_livre',
    productName: '',
    sku: '',
    costPrice: 30,
    salePrice: 0,
    shippingCost: firstMarketplace?.defaultShippingCost ?? 0,
    packagingCost: 2,
    otherCosts: 0,
    commissionPercent: firstMarketplace?.commissionPercent ?? 0,
    fixedMarketplaceFee: firstMarketplace?.fixedFee ?? 0,
    taxPercent: firstMarketplace?.taxPercent ?? 0,
    financialFeePercent: firstMarketplace?.financialFeePercent ?? 0,
    desiredMarginPercent: 20,
  };
}

export function PricingPage({ marketplaces, onSaveProduct }: PricingPageProps) {
  const [input, setInput] = useState<ProductPricingInput>(() =>
    createInitialInput(marketplaces),
  );
  const result = usePricingCalculator(input);
  const canSave =
    input.productName.trim().length > 0 &&
    result.effectiveSalePrice > 0 &&
    (result.warnings?.length ?? 0) === 0;

  function handleSave() {
    if (!canSave) return;

    const now = new Date().toISOString();
    const product: PricedProduct = {
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `product-${Date.now()}`,
      marketplace: input.marketplace,
      productName: input.productName.trim(),
      sku: input.sku?.trim(),
      input,
      result,
      createdAt: now,
      updatedAt: now,
    };

    onSaveProduct(product);
  }

  return (
    <>
      <PageHeader
        title="Precificador rapido"
        description="Calcule custos, taxas e margem de contribuicao em tempo real."
      />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_420px]">
        <QuickPricerForm
          input={input}
          marketplaces={marketplaces}
          onChange={setInput}
          onSave={handleSave}
          canSave={canSave}
        />
        <PricingResultPanel result={result} />
      </div>
    </>
  );
}
