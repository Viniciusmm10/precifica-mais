import type {
  MarketplaceFeeConfig,
  MarketplaceType,
  ProductPricingInput,
} from '../../domain/pricing/pricing.types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { FormInputMoney } from './FormInputMoney';
import { FormInputPercent } from './FormInputPercent';
import { SelectMarketplace } from './SelectMarketplace';

interface QuickPricerFormProps {
  input: ProductPricingInput;
  marketplaces: MarketplaceFeeConfig[];
  onChange: (input: ProductPricingInput) => void;
  onSave: () => void;
  canSave: boolean;
}

export function QuickPricerForm({
  input,
  marketplaces,
  onChange,
  onSave,
  canSave,
}: QuickPricerFormProps) {
  function update<K extends keyof ProductPricingInput>(
    key: K,
    value: ProductPricingInput[K],
  ) {
    onChange({ ...input, [key]: value });
  }

  function handleMarketplaceChange(marketplace: MarketplaceType) {
    const config = marketplaces.find((item) => item.marketplace === marketplace);

    onChange({
      ...input,
      marketplace,
      commissionPercent: config?.commissionPercent ?? input.commissionPercent,
      fixedMarketplaceFee: config?.fixedFee ?? input.fixedMarketplaceFee,
      taxPercent: config?.taxPercent ?? input.taxPercent,
      financialFeePercent: config?.financialFeePercent ?? input.financialFeePercent,
      shippingCost: config?.defaultShippingCost ?? input.shippingCost,
    });
  }

  return (
    <Card className="p-6 xl:p-8">
      <div className="mb-5 flex flex-col justify-between gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Precificador rapido</h3>
          <p className="mt-1 text-sm text-slate-400">
            Ajuste os campos e acompanhe a margem em tempo real.
          </p>
        </div>
<Button type="button" className="w-full md:w-auto" onClick={onSave} disabled={!canSave}>
          Salvar produto
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SelectMarketplace
          value={input.marketplace}
          marketplaces={marketplaces}
          onChange={handleMarketplaceChange}
        />

        <label className="block md:col-span-1 xl:col-span-2">
          <span className="mb-1.5 block text-xs font-semibold text-slate-600">
            Produto
          </span>
          <Input
            value={input.productName}
            placeholder="Ex: Kit cabo USB-C"
            onChange={(event) => update('productName', event.target.value)}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-600">SKU</span>
          <Input
            value={input.sku ?? ''}
            placeholder="SKU opcional"
            onChange={(event) => update('sku', event.target.value)}
          />
        </label>

        <FormInputMoney
          label="Custo do produto"
          value={input.costPrice}
          onChange={(value) => update('costPrice', value ?? 0)}
        />
        <FormInputMoney
          label="Preço Final do Produto"
          value={input.salePrice}
          emptyWhenZero
          placeholder=""
          onChange={(value) => update('salePrice', value ?? 0)}
        />
        <FormInputPercent
          label="Comissao marketplace"
          value={input.commissionPercent}
          onChange={(value) => update('commissionPercent', value ?? 0)}
        />
        <FormInputMoney
          label="Taxa fixa"
          value={input.fixedMarketplaceFee}
          onChange={(value) => update('fixedMarketplaceFee', value ?? 0)}
        />
        <FormInputPercent
          label="Imposto"
          value={input.taxPercent}
          onChange={(value) => update('taxPercent', value ?? 0)}
        />
        <FormInputPercent
          label="Taxa financeira"
          value={input.financialFeePercent ?? 0}
          onChange={(value) => update('financialFeePercent', value ?? 0)}
        />
        <FormInputMoney
          label="Frete"
          value={input.shippingCost}
          onChange={(value) => update('shippingCost', value ?? 0)}
        />
        <FormInputMoney
          label="Embalagem"
          value={input.packagingCost}
          onChange={(value) => update('packagingCost', value ?? 0)}
        />
        <FormInputMoney
          label="Outros custos"
          value={input.otherCosts}
          onChange={(value) => update('otherCosts', value ?? 0)}
        />
        <FormInputPercent
          label="Margem desejada"
          value={input.desiredMarginPercent ?? 0}
          emptyWhenZero
          onChange={(value) => update('desiredMarginPercent', value)}
        />
      </div>
    </Card>
  );
}
