import { generateId } from "../../formatters/slug";
import { SEED_ORDERS } from "../../seed/orders";
import { RepositoryError } from "../../types/common";
import type {
  CreateOrderInput,
  Order,
  OrderItem,
  OrderStatus,
  UpdateOrderInput,
} from "../../types/order";
import { validateOrderInput } from "../../validation/schemas";
import type { OrderRepository } from "../interfaces";
import {
  MOCK_STORAGE_KEYS,
  mockTick,
  readMockJson,
  writeMockJson,
} from "./storage";

function loadOrders(): Order[] {
  const list = readMockJson<Order[]>(MOCK_STORAGE_KEYS.orders, SEED_ORDERS);
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function buildOrderItems(inputItems: CreateOrderInput["items"]): {
  items: OrderItem[];
  totalNgn: number;
} {
  let totalNgn = 0;
  const items: OrderItem[] = inputItems.map((raw) => {
    const unitPriceNgn = Math.round(raw.unitPriceNgn);
    const lineTotalNgn = unitPriceNgn * raw.quantity;
    totalNgn += lineTotalNgn;
    return {
      productId: raw.productId,
      name: raw.name.trim(),
      unitPriceNgn,
      quantity: raw.quantity,
      lineTotalNgn,
    };
  });
  return { items, totalNgn };
}

export function createMockOrderRepository(): OrderRepository {
  return {
    async listRecent(limitCount = 5): Promise<Order[]> {
      await mockTick();
      return loadOrders().slice(0, limitCount);
    },

    async listAll(): Promise<Order[]> {
      await mockTick();
      return loadOrders();
    },

    async getById(id: string): Promise<Order | null> {
      await mockTick();
      return loadOrders().find((o) => o.id === id) ?? null;
    },

    async create(input: CreateOrderInput): Promise<Order> {
      validateOrderInput(input);
      const list = loadOrders();
      const now = new Date().toISOString();
      const { items, totalNgn } = buildOrderItems(input.items);
      const seq = (list.length + 1001).toString();

      const created: Order = {
        id: generateId("ord"),
        orderNumber: `JV-${seq}`,
        channel: input.channel,
        status: input.status ?? "pending",
        customerName: input.customerName.trim(),
        customerPhone: input.customerPhone?.trim() || undefined,
        items,
        totalNgn,
        notes: input.notes?.trim() || undefined,
        isPlaceholder: false,
        createdAt: now,
        updatedAt: now,
      };

      writeMockJson(MOCK_STORAGE_KEYS.orders, [created, ...list]);
      return created;
    },

    async update(id: string, input: UpdateOrderInput): Promise<Order> {
      const list = loadOrders();
      const idx = list.findIndex((o) => o.id === id);
      if (idx === -1) {
        throw new RepositoryError("NOT_FOUND", "Order not found.");
      }
      const current = list[idx]!;
      const rebuilt = input.items ? buildOrderItems(input.items) : null;
      const updated: Order = {
        ...current,
        channel: input.channel ?? current.channel,
        status: input.status ?? current.status,
        customerName:
          input.customerName !== undefined
            ? input.customerName.trim()
            : current.customerName,
        customerPhone:
          input.customerPhone !== undefined
            ? input.customerPhone.trim() || undefined
            : current.customerPhone,
        items: rebuilt ? rebuilt.items : current.items,
        totalNgn: rebuilt ? rebuilt.totalNgn : current.totalNgn,
        notes:
          input.notes !== undefined
            ? input.notes.trim() || undefined
            : current.notes,
        updatedAt: new Date().toISOString(),
      };
      list[idx] = updated;
      writeMockJson(MOCK_STORAGE_KEYS.orders, list);
      return updated;
    },

    async updateStatus(id: string, status: OrderStatus): Promise<Order> {
      return this.update(id, { status });
    },
  };
}
