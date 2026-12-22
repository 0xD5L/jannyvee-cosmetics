import type { DataRepositories } from "../interfaces";
import { createMockAuthRepository } from "./auth-repo";
import { createMockCategoryRepository } from "./category-repo";
import { createMockMediaRepository } from "./media-repo";
import { createMockOrderRepository } from "./order-repo";
import { createMockProductRepository } from "./product-repo";
import { createMockSettingsRepository } from "./settings-repo";

export function createMockRepositories(): DataRepositories {
  return {
    mode: "mock",
    products: createMockProductRepository(),
    categories: createMockCategoryRepository(),
    orders: createMockOrderRepository(),
    settings: createMockSettingsRepository(),
    media: createMockMediaRepository(),
    auth: createMockAuthRepository(),
  };
}

export { MOCK_STORAGE_KEYS } from "./storage";
