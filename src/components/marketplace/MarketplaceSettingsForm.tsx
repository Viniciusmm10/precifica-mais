import { Card } from '../ui/Card';

export function MarketplaceSettingsForm() {
  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold text-slate-100">Proxima etapa</h3>
      <p className="mt-1 text-sm text-slate-400">
        No MVP atual as taxas padrao estao mockadas. A edicao persistida entra na
        proxima iteracao.
      </p>
    </Card>
  );
}
