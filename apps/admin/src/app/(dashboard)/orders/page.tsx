"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  formatDateTime,
  type CreateOrderInput,
  type Order,
  type OrderStatus,
  type Product,
} from "@jannyvee/shared";
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  LoadingState,
  PriceTag,
  Select,
} from "@jannyvee/ui";
import { OrderFormModal } from "@/components/OrderFormModal";
import { getRepositories } from "@/lib/data";
import { useAdminUiStore } from "@/store/ui-store";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "confirmed",
  "ready",
  "completed",
  "cancelled",
];

function statusTone(status: OrderStatus) {
  switch (status) {
    case "completed":
      return "success" as const;
    case "ready":
    case "confirmed":
      return "accent" as const;
    case "cancelled":
      return "danger" as const;
    case "pending":
    default:
      return "warning" as const;
  }
}

export default function AdminOrdersPage() {
  const pushToast = useAdminUiStore((state) => state.pushToast);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const repos = getRepositories();
    Promise.all([
      repos.orders.listAll(),
      repos.products.listAll({ includeArchived: false }),
    ])
      .then(([orderList, prodList]) => {
        if (!active) return;
        setOrders(orderList);
        setProducts(prodList);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load orders.");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  const handleCreate = async (input: CreateOrderInput) => {
    await getRepositories().orders.create(input);
    pushToast("success", "Order logged.");
    reload();
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    setBusyId(orderId);
    try {
      await getRepositories().orders.updateStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      pushToast("success", `Order marked as ${status}.`);
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Could not update order status."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E1714]">
            Orders
          </h1>
          <p className="mt-0.5 text-sm text-[#5A4D46]">
            Manual entry for WhatsApp and walk-in orders with status tracking.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Log Order
        </Button>
      </div>

      {loading ? (
        <LoadingState label="Loading orders…" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders logged"
          description="Log incoming WhatsApp or walk-in sales to track pickup and completion."
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-lg border border-[#DDD3C6] bg-white p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#5A4D46]">
                      {order.orderNumber}
                    </span>
                    <Badge tone="neutral">
                      {order.channel === "whatsapp" ? "WhatsApp" : "Walk-in"}
                    </Badge>
                    <Badge tone={statusTone(order.status)}>{order.status}</Badge>
                    {order.isPlaceholder ? (
                      <Badge tone="neutral">Placeholder</Badge>
                    ) : null}
                  </div>
                  <h2 className="mt-1.5 text-base font-semibold text-[#1E1714]">
                    {order.customerName}
                  </h2>
                  <p className="text-xs text-[#5A4D46]">
                    {order.customerPhone ? `${order.customerPhone} · ` : ""}
                    {formatDateTime(order.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <PriceTag amountNgn={order.totalNgn} className="text-base" />
                  <div className="w-36">
                    <label
                      htmlFor={`order-status-${order.id}`}
                      className="sr-only"
                    >
                      Status for {order.orderNumber}
                    </label>
                    <Select
                      id={`order-status-${order.id}`}
                      value={order.status}
                      disabled={busyId === order.id}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          e.target.value as OrderStatus
                        )
                      }
                      className="min-h-9 py-1 text-xs"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
              </div>

              <ul className="mt-3 divide-y divide-[#F1EBE1] border-t border-[#EFEAE2] pt-2 text-xs text-[#3E342E]">
                {order.items.map((item, idx) => (
                  <li
                    key={`${order.id}-${idx}`}
                    className="flex items-center justify-between gap-2 py-1.5"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <PriceTag
                      amountNgn={item.lineTotalNgn}
                      className="text-xs font-medium text-[#3E342E]"
                    />
                  </li>
                ))}
              </ul>

              {order.notes ? (
                <p className="mt-2 rounded bg-[#FAF7F2] px-3 py-2 text-xs text-[#5A4D46]">
                  {order.notes}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}

      <OrderFormModal
        open={modalOpen}
        products={products}
        onSave={handleCreate}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
