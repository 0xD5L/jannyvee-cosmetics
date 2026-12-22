import type {
  AdminSession,
  SignInInput,
} from "../types/auth";
import type {
  Category,
  CreateCategoryInput,
  RenameCategoryInput,
} from "../types/category";
import type {
  ListProductsFilter,
  Unsubscribe,
} from "../types/common";
import type {
  CreateOrderInput,
  Order,
  OrderStatus,
  UpdateOrderInput,
} from "../types/order";
import type {
  CreateProductInput,
  Product,
  ProductImage,
  UpdateProductInput,
} from "../types/product";
import type {
  PublicSettings,
  UpdatePublicSettingsInput,
} from "../types/settings";

export interface ProductRepository {
  listPublic(filter?: ListProductsFilter): Promise<Product[]>;
  listAll(options?: { includeArchived?: boolean }): Promise<Product[]>;
  getBySlug(slug: string, options?: { includeUnpublished?: boolean }): Promise<Product | null>;
  getById(id: string): Promise<Product | null>;
  create(input: CreateProductInput): Promise<Product>;
  update(id: string, input: UpdateProductInput): Promise<Product>;
  archive(id: string): Promise<Product>;
  restore(id: string): Promise<Product>;
  subscribePublic?(
    onData: (products: Product[]) => void,
    onError: (error: Error) => void,
    filter?: ListProductsFilter
  ): Unsubscribe;
}

export interface CategoryRepository {
  listPublic(): Promise<Category[]>;
  listAll(): Promise<Category[]>;
  create(input: CreateCategoryInput): Promise<Category>;
  rename(id: string, input: RenameCategoryInput): Promise<Category>;
  setVisibility(id: string, isVisible: boolean): Promise<Category>;
  reorder(orderedIds: string[]): Promise<Category[]>;
  subscribePublic?(
    onData: (categories: Category[]) => void,
    onError: (error: Error) => void
  ): Unsubscribe;
}

export interface OrderRepository {
  listRecent(limitCount?: number): Promise<Order[]>;
  listAll(): Promise<Order[]>;
  getById(id: string): Promise<Order | null>;
  create(input: CreateOrderInput): Promise<Order>;
  update(id: string, input: UpdateOrderInput): Promise<Order>;
  updateStatus(id: string, status: OrderStatus): Promise<Order>;
}

export interface SettingsRepository {
  getPublic(): Promise<PublicSettings>;
  updatePublic(input: UpdatePublicSettingsInput): Promise<PublicSettings>;
  subscribePublic?(
    onData: (settings: PublicSettings) => void,
    onError: (error: Error) => void
  ): Unsubscribe;
}

export interface MediaRepository {
  uploadProductImage(file: File, productId: string): Promise<ProductImage>;
  deleteProductImage(image: ProductImage): Promise<void>;
}

export interface AuthRepository {
  getSession(): Promise<AdminSession | null>;
  onAuthStateChanged(callback: (session: AdminSession | null) => void): Unsubscribe;
  signIn(input: SignInInput): Promise<AdminSession>;
  signOut(): Promise<void>;
}

export interface DataRepositories {
  mode: "mock" | "firebase";
  products: ProductRepository;
  categories: CategoryRepository;
  orders: OrderRepository;
  settings: SettingsRepository;
  media: MediaRepository;
  auth: AuthRepository;
}
