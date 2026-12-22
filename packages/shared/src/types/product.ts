export type ProductStatus = "draft" | "published" | "archived";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  storagePath?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  /** Whole Nigerian Naira (NGN) integer value. */
  priceNgn: number;
  stockQty: number;
  lowStockThreshold: number;
  status: ProductStatus;
  featured: boolean;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  isPlaceholder: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductInput {
  name: string;
  categoryId: string;
  priceNgn: number;
  stockQty: number;
  lowStockThreshold: number;
  status: ProductStatus;
  featured: boolean;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  isPlaceholder?: boolean;
}

export type UpdateProductInput = Partial<CreateProductInput>;

export type StockLevel = "in_stock" | "low_stock" | "out_of_stock";

export function getStockLevel(product: Pick<Product, "stockQty" | "lowStockThreshold">): StockLevel {
  if (product.stockQty <= 0) return "out_of_stock";
  if (product.stockQty <= product.lowStockThreshold) return "low_stock";
  return "in_stock";
}
