import type { PricedProduct } from '../pricing/pricing.types';
import { getStorageItem, setStorageItem } from '../../lib/storage';

const STORAGE_KEY = 'precificador-marketplace-products';

export function getStoredProducts(fallback: PricedProduct[]): PricedProduct[] {
  return getStorageItem<PricedProduct[]>(STORAGE_KEY, fallback);
}

export function persistProducts(products: PricedProduct[]): void {
  setStorageItem(STORAGE_KEY, products);
}
