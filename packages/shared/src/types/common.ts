export type Unsubscribe = () => void;

export type DataAdapterMode = "mock" | "firebase";

export type ProductSortOption =
  | "featured"
  | "price_asc"
  | "price_desc"
  | "newest";

export interface ListProductsFilter {
  search?: string;
  categoryId?: string;
  sort?: ProductSortOption;
  featuredOnly?: boolean;
}

export class RepositoryError extends Error {
  public readonly code:
    | "NOT_FOUND"
    | "VALIDATION"
    | "CONFLICT"
    | "PERMISSION_DENIED"
    | "UNAVAILABLE"
    | "STORAGE_QUOTA"
    | "UNSUPPORTED"
    | "UNKNOWN";

  constructor(
    code: RepositoryError["code"],
    message: string,
    public override readonly cause?: unknown
  ) {
    super(message);
    this.name = "RepositoryError";
    this.code = code;
  }
}
