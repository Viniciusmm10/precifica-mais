import { PageHeader } from '../components/layout/PageHeader';
import { EmptyState } from '../components/ui/EmptyState';

export function ProductDetailPage() {
  return (
    <>
      <PageHeader
        title="Detalhe do produto"
        description="Area reservada para detalhamento completo e historico futuro."
      />
      <EmptyState
        title="Detalhe dedicado em desenvolvimento"
        description="O MVP atual prioriza cadastro, calculo e lista de produtos salvos."
      />
    </>
  );
}
