import { generateId, slugify } from "../../formatters/slug";
import { SEED_CATEGORIES } from "../../seed/categories";
import type {
  Category,
  CreateCategoryInput,
  RenameCategoryInput,
} from "../../types/category";
import { RepositoryError, type Unsubscribe } from "../../types/common";
import { validateCategoryInput } from "../../validation/schemas";
import type { CategoryRepository } from "../interfaces";
import {
  MOCK_STORAGE_KEYS,
  mockTick,
  readMockJson,
  subscribeMockKey,
  writeMockJson,
} from "./storage";

function loadCategories(): Category[] {
  const list = readMockJson<Category[]>(
    MOCK_STORAGE_KEYS.categories,
    SEED_CATEGORIES
  );
  return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function createMockCategoryRepository(): CategoryRepository {
  return {
    async listPublic(): Promise<Category[]> {
      await mockTick();
      return loadCategories().filter((cat) => cat.isVisible);
    },

    async listAll(): Promise<Category[]> {
      await mockTick();
      return loadCategories();
    },

    async create(input: CreateCategoryInput): Promise<Category> {
      validateCategoryInput(input);
      const list = loadCategories();
      const now = new Date().toISOString();
      const baseSlug = slugify(input.name);
      const slugExists = list.some((c) => c.slug === baseSlug);
      const nextSort =
        list.length > 0
          ? Math.max(...list.map((c) => c.sortOrder)) + 1
          : 0;

      const created: Category = {
        id: generateId("cat"),
        name: input.name.trim(),
        slug: slugExists ? `${baseSlug}-${Date.now().toString(36).slice(-3)}` : baseSlug,
        sortOrder: nextSort,
        isVisible: input.isVisible ?? true,
        description: input.description?.trim() || undefined,
        isPlaceholder: input.isPlaceholder ?? false,
        createdAt: now,
        updatedAt: now,
      };

      const next = [...list, created];
      writeMockJson(MOCK_STORAGE_KEYS.categories, next);
      return created;
    },

    async rename(id: string, input: RenameCategoryInput): Promise<Category> {
      validateCategoryInput(input);
      const list = loadCategories();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) {
        throw new RepositoryError("NOT_FOUND", "Category not found.");
      }
      const current = list[idx]!;
      const updated: Category = {
        ...current,
        name: input.name.trim(),
        description:
          input.description !== undefined
            ? input.description.trim() || undefined
            : current.description,
        isPlaceholder: false,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeMockJson(MOCK_STORAGE_KEYS.categories, list);
      return updated;
    },

    async setVisibility(id: string, isVisible: boolean): Promise<Category> {
      const list = loadCategories();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) {
        throw new RepositoryError("NOT_FOUND", "Category not found.");
      }
      const updated: Category = {
        ...list[idx]!,
        isVisible,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeMockJson(MOCK_STORAGE_KEYS.categories, list);
      return updated;
    },

    async reorder(orderedIds: string[]): Promise<Category[]> {
      const list = loadCategories();
      const byId = new Map(list.map((c) => [c.id, c]));
      const now = new Date().toISOString();
      const reordered: Category[] = [];

      orderedIds.forEach((id, index) => {
        const found = byId.get(id);
        if (found) {
          reordered.push({ ...found, sortOrder: index, updatedAt: now });
          byId.delete(id);
        }
      });

      // Keep any categories not explicitly passed in orderedIds at the end.
      for (const leftover of byId.values()) {
        reordered.push({
          ...leftover,
          sortOrder: reordered.length,
          updatedAt: now,
        });
      }

      writeMockJson(MOCK_STORAGE_KEYS.categories, reordered);
      return reordered;
    },

    subscribePublic(
      onData: (categories: Category[]) => void,
      onError: (error: Error) => void
    ): Unsubscribe {
      const emit = () => {
        try {
          onData(loadCategories().filter((c) => c.isVisible));
        } catch (err) {
          onError(err instanceof Error ? err : new Error("Failed to read categories."));
        }
      };
      emit();
      return subscribeMockKey(MOCK_STORAGE_KEYS.categories, emit);
    },
  };
}
