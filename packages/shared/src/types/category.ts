export interface Category {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  isVisible: boolean;
  description?: string;
  isPlaceholder: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryInput {
  name: string;
  description?: string;
  isVisible?: boolean;
  isPlaceholder?: boolean;
}

export interface RenameCategoryInput {
  name: string;
  description?: string;
}
