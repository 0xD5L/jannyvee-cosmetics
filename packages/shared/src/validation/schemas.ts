import { RepositoryError } from "../types/common";
import type { CreateCategoryInput } from "../types/category";
import type { CreateOrderInput } from "../types/order";
import type { CreateProductInput, UpdateProductInput } from "../types/product";
import type { UpdatePublicSettingsInput } from "../types/settings";

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_IMAGE_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateImageFile(file: File): void {
  if (
    !ALLOWED_IMAGE_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
    )
  ) {
    throw new RepositoryError(
      "VALIDATION",
      "Only JPEG, PNG, and WebP images are supported."
    );
  }
  if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
    throw new RepositoryError(
      "VALIDATION",
      "Image must be 2 MB or smaller so the store stays fast on mobile networks."
    );
  }
}

export function validateCategoryInput(input: CreateCategoryInput): void {
  if (!input.name.trim()) {
    throw new RepositoryError("VALIDATION", "Category name is required.");
  }
  if (input.name.trim().length > 60) {
    throw new RepositoryError(
      "VALIDATION",
      "Category name must be 60 characters or fewer."
    );
  }
}

export function validateProductInput(
  input: CreateProductInput | UpdateProductInput,
  partial = false
): void {
  if (!partial || input.name !== undefined) {
    if (!input.name?.trim()) {
      throw new RepositoryError("VALIDATION", "Product name is required.");
    }
    if (input.name.trim().length > 100) {
      throw new RepositoryError(
        "VALIDATION",
        "Product name must be 100 characters or fewer."
      );
    }
  }
  if (!partial || input.categoryId !== undefined) {
    if (!input.categoryId?.trim()) {
      throw new RepositoryError("VALIDATION", "Select a category.");
    }
  }
  if (!partial || input.priceNgn !== undefined) {
    if (
      typeof input.priceNgn !== "number" ||
      !Number.isFinite(input.priceNgn) ||
      input.priceNgn < 0
    ) {
      throw new RepositoryError(
        "VALIDATION",
        "Price must be a valid non-negative NGN amount."
      );
    }
  }
  if (!partial || input.stockQty !== undefined) {
    if (
      typeof input.stockQty !== "number" ||
      !Number.isInteger(input.stockQty) ||
      input.stockQty < 0
    ) {
      throw new RepositoryError(
        "VALIDATION",
        "Stock quantity must be a whole number of 0 or more."
      );
    }
  }
  if (!partial || input.lowStockThreshold !== undefined) {
    if (
      typeof input.lowStockThreshold !== "number" ||
      !Number.isInteger(input.lowStockThreshold) ||
      input.lowStockThreshold < 0
    ) {
      throw new RepositoryError(
        "VALIDATION",
        "Low stock threshold must be a whole number of 0 or more."
      );
    }
  }
}

export function validateOrderInput(input: CreateOrderInput): void {
  if (!input.customerName.trim()) {
    throw new RepositoryError("VALIDATION", "Customer name is required.");
  }
  if (!input.items.length) {
    throw new RepositoryError("VALIDATION", "Add at least one order item.");
  }
  for (const item of input.items) {
    if (!item.name.trim()) {
      throw new RepositoryError("VALIDATION", "Each item needs a name.");
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new RepositoryError(
        "VALIDATION",
        "Item quantity must be at least 1."
      );
    }
    if (!Number.isFinite(item.unitPriceNgn) || item.unitPriceNgn < 0) {
      throw new RepositoryError(
        "VALIDATION",
        "Item price must be a non-negative NGN amount."
      );
    }
  }
}

export function validateSettingsInput(input: UpdatePublicSettingsInput): void {
  if (input.storeName !== undefined && !input.storeName.trim()) {
    throw new RepositoryError("VALIDATION", "Store name cannot be empty.");
  }
  if (input.phone !== undefined && !input.phone.trim()) {
    throw new RepositoryError("VALIDATION", "Phone number cannot be empty.");
  }
  if (
    input.latitude !== undefined &&
    (Number.isNaN(input.latitude) || input.latitude < -90 || input.latitude > 90)
  ) {
    throw new RepositoryError("VALIDATION", "Latitude must be between -90 and 90.");
  }
  if (
    input.longitude !== undefined &&
    (Number.isNaN(input.longitude) || input.longitude < -180 || input.longitude > 180)
  ) {
    throw new RepositoryError("VALIDATION", "Longitude must be between -180 and 180.");
  }
  if (
    input.lowStockDefault !== undefined &&
    (!Number.isInteger(input.lowStockDefault) || input.lowStockDefault < 0)
  ) {
    throw new RepositoryError(
      "VALIDATION",
      "Default low stock threshold must be a whole number of 0 or more."
    );
  }
}
