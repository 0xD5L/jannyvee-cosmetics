export type OrderChannel = "whatsapp" | "walk_in";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "ready"
  | "completed"
  | "cancelled";

export interface OrderItem {
  productId?: string;
  name: string;
  unitPriceNgn: number;
  quantity: number;
  lineTotalNgn: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  channel: OrderChannel;
  status: OrderStatus;
  customerName: string;
  customerPhone?: string;
  items: OrderItem[];
  totalNgn: number;
  notes?: string;
  isPlaceholder?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderItemInput {
  productId?: string;
  name: string;
  unitPriceNgn: number;
  quantity: number;
}

export interface CreateOrderInput {
  channel: OrderChannel;
  status?: OrderStatus;
  customerName: string;
  customerPhone?: string;
  items: CreateOrderItemInput[];
  notes?: string;
}

export interface UpdateOrderInput {
  channel?: OrderChannel;
  status?: OrderStatus;
  customerName?: string;
  customerPhone?: string;
  items?: CreateOrderItemInput[];
  notes?: string;
}
