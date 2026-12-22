import { generateId, slugify } from "../../formatters/slug";
import { SEED_PRODUCTS } from "../../seed/products";
import type {
  ListProductsFilter,
  Unsubscribe,
} from "../../types/common";
import { RepositoryError } from "../../types/common";
import type {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from "../../types/product";
import { validateProductInput } from "../../validation/schemas";
import type { ProductRepository } from "../interfaces";
import {
  MOCK_STORAGE_KEYS,
  mockTick,
  readMockJson,
  subscribeMockKey,
  writeMockJson,
} from "./storage";

function loadProducts(): Product[] {
  return readMockJson<Product[]>(MOCK_STORAGE_KEYS.products, SEED_PRODUCTS);
}

function applyPublicFilter(
  products: Product[],
  filter?: ListProductsFilter
): Product[] {
  let result = products.filter((p) => p.status === "published");

  if (filter?.featuredOnly) {
    result = result.filter((p) => p.featured);
  }
  if (filter?.categoryId) {
    result = result.filter((p) => p.categoryId === filter.categoryId);
  }
  if (filter?.search?.trim()) {
    const q = filter.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  const sort = filter?.sort ?? "featured";
  return [...result].sort((a, b) => {
    switch (sort) {
      case "price_asc":
        return a.priceNgn - b.priceNgn;
      case "price_desc":
        return b.priceNgn - a.priceNgn;
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "featured":
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.createdAt.localeCompare(a.createdAt);
    }
  });
}

export function createMockProductRepository(): ProductRepository {
  return {
    async listPublic(filter?: ListProductsFilter): Promise<Product[]> {
      await mockTick();
      return applyPublicFilter(loadProducts(), filter);
    },

    async listAll(options?: { includeArchived?: boolean }): Promise<Product[]> {
      await mockTick();
      const list = loadProducts();
      const filtered = options?.includeArchived
        ? list
        : list.filter((p) => p.status !== "archived");
      return [...filtered].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    },

    async getBySlug(
      slug: string,
      options?: { includeUnpublished?: boolean }
    ): Promise<Product | null> {
      await mockTick();
      const found = loadProducts().find((p) => p.slug === slug);
      if (!found) return null;
      if (!options?.includeUnpublished && found.status !== "published") {
        return null;
      }
      return found;
    },

    async getById(id: string): Promise<Product | null> {
      await mockTick();
      return loadProducts().find((p) => p.id === id) ?? null;
    },

    async create(input: CreateProductInput): Promise<Product> {
      validateProductInput(input, false);
      const list = loadProducts();
      const now = new Date().toISOString();
      const baseSlug = slugify(input.name);
      const slugTaken = list.some((p) => p.slug === baseSlug);

      const created: Product = {
        id: generateId("prod"),
        slug: slugTaken ? `${baseSlug}-${Date.now().toString(36).slice(-3)}` : baseSlug,
        name: input.name.trim(),
        categoryId: input.categoryId,
        priceNgn: Math.round(input.priceNgn),
        stockQty: input.stockQty,
        lowStockThreshold: input.lowStockThreshold,
        status: input.status,
        featured: input.featured,
        shortDescription: input.shortDescription.trim(),
        description: input.description.trim(),
        images: input.images,
        isPlaceholder: input.isPlaceholder ?? false,
        createdAt: now,
        updatedAt: now,
      };

      writeMockJson(MOCK_STORAGE_KEYS.products, [created, ...list]);
      return created;
    },

    async update(id: string, input: UpdateProductInput): Promise<Product> {
      validateProductInput(input, true);
      const list = loadProducts();
      const idx = list.findIndex((p) => p.id === id);
      if (idx === -1) {
        throw new RepositoryError("NOT_FOUND", "Product not found.");
      }
      const current = list[idx]!;
      const updated: Product = {
        ...current,
        ...input,
        name: input.name !== undefined ? input.name.trim() : current.name,
        priceNgn:
          input.priceNgn !== undefined
            ? Math.round(input.priceNgn)
            : current.priceNgn,
        shortDescription:
          input.shortDescription !== undefined
            ? input.shortDescription.trim()
            : current.shortDescription,
        description:
          input.description !== undefined
            ? input.description.trim()
            : current.description,
        isPlaceholder:
          input.isPlaceholder !== undefined ? input.isPlaceholder : false,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeMockJson(MOCK_STORAGE_KEYS.products, list);
      return updated;
    },

    async archive(id: string): Promise<Product> {
      return this.update(id, { status: "archived", featured: false });
    },

    async restore(id: string): Promise<Product> {
      return this.update(id, { status: "draft" });
    },

    subscribePublic(
      onData: (products: Product[]) => void,
      onError: (error: Error) => void,
      filter?: ListProductsFilter
    ): Unsubscribe {
      const emit = () => {
        try {
          onData(applyPublicFilter(loadProducts(), filter));
        } catch (err) {
          onError(err instanceof Error ? err : new Error("Failed to read products."));
        }
      };
      emit();
      return subscribeMockKey(MOCK_STORAGE_KEYS.products, emit);
    },
  };
}
