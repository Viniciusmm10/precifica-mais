import { useMemo, useState } from 'react';
import type { PricedProduct } from '../domain/pricing/pricing.types';
import { PageHeader } from '../components/layout/PageHeader';
import { ProductFilters } from '../components/products/ProductFilters';
import { ProductTable } from '../components/products/ProductTable';
import { getMarketplaceLabel } from '../domain/marketplace/marketplace.labels';

interface ProductsPageProps {
  products: PricedProduct[];
  onDeleteProduct: (productId: string) => void;
}

export function ProductsPage({ products, onDeleteProduct }: ProductsPageProps) {
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return products;

    return products.filter((product) => {
      const fields = [
        product.productName,
        product.sku ?? '',
        getMarketplaceLabel(product.marketplace),
      ];

      return fields.some((field) => field.toLowerCase().includes(normalizedQuery));
    });
  }, [products, query]);

  return (
    <>
      <PageHeader
        title="Produtos precificados"
        description="Produtos salvos com preco, custo total e margem em destaque."
      />
      <ProductFilters query={query} onQueryChange={setQuery} />
      <ProductTable products={filteredProducts} onDelete={onDeleteProduct} />
    </>
  );
}
