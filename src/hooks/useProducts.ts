import { useEffect, useMemo, useState } from 'react';
import { getStoredProducts, persistProducts } from '../domain/products/product.repository';
import type { PricedProduct } from '../domain/pricing/pricing.types';
import { mockProducts } from '../data/mockProducts';

export function useProducts() {
  const [products, setProducts] = useState<PricedProduct[]>(() =>
    getStoredProducts(mockProducts),
  );

  useEffect(() => {
    persistProducts(products);
  }, [products]);

  const dashboard = useMemo(() => {
    const totalProducts = products.length;
    const totalMarginValue = products.reduce(
      (sum, product) => sum + product.result.contributionMarginValue,
      0,
    );
    const averageMarginPercent =
      totalProducts === 0
        ? 0
        : products.reduce(
            (sum, product) => sum + product.result.contributionMarginPercent,
            0,
          ) / totalProducts;
    const negativeProducts = products.filter(
      (product) => product.result.status === 'negative',
    ).length;

    return {
      totalProducts,
      totalMarginValue,
      averageMarginPercent,
      negativeProducts,
    };
  }, [products]);

  function addProduct(product: PricedProduct) {
    setProducts((current) => [product, ...current]);
  }

  function removeProduct(productId: string) {
    setProducts((current) => current.filter((product) => product.id !== productId));
  }

  return { products, dashboard, addProduct, removeProduct };
}
