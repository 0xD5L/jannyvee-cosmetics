"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatDate,
  getStockLevel,
  type Order,
  type Product,
} from "@jannyvee/shared";
import {
  Badge,
  buttonClasses,
  EmptyState,
  ErrorState,
  LoadingState,
  PriceTag,
} from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";

function orderStatusTone(status: Order["status"]) {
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

export default function AdminOverviewPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const repos = getRepositories();
    Promise.all([
      repos.products.listAll({ includeArchived: false }),
      repos.orders.listRecent(5),
    ])
      .then(([prodList, orderList]) => {
        if (!active) return;
        setProducts(prodList);
        setOrders(orderList);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load overview.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (loading) return <LoadingState label="Loading overview…" />;
  if (error) {
    return (
      <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
    );
  }

  const lowStock = products.filter((p) => getStockLevel(p) === "low_stock");
  const outOfStock = products.filter((p) => getStockLevel(p) === "out_of_stock");
  const publishedCount = products.filter((p) => p.status === "published").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E1714]">
            Overview
          </h1>
          <p className="mt-0.5 text-sm text-[#5A4D46]">
            Snapshot of active inventory and recent manual orders.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            Manage products
          </Link>
          <Link
            href="/orders"
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            Log order
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-lg border border-[#DDD3C6] bg-white p-4">
          <p className="text-xs font-medium text-[#5A4D46]">Active products</p>
          <p className="mt-1 tabular-nums text-2xl font-bold text-[#1E1714]">
            {products.length}
          </p>
          <p className="mt-0.5 text-xs text-[#5A4D46]">
            {publishedCount} published
          </p>
        </div>
        <div className="rounded-lg border border-[#DDD3C6] bg-white p-4">
          <p className="text-xs font-medium text-[#5A4D46]">Low stock</p>
          <p className="mt-1 tabular-nums text-2xl font-bold text-[#8A5300]">
            {lowStock.length}
          </p>
          <p className="mt-0.5 text-xs text-[#5A4D46]">At or below threshold</p>
        </div>
        <div className="rounded-lg border border-[#DDD3C6] bg-white p-4">
          <p className="text-xs font-medium text-[#5A4D46]">Out of stock</p>
          <p className="mt-1 tabular-nums text-2xl font-bold text-[#9B2C2C]">
            {outOfStock.length}
          </p>
          <p className="mt-0.5 text-xs text-[#5A4D46]">Needs restock</p>
        </div>
        <div className="rounded-lg border border-[#DDD3C6] bg-white p-4">
          <p className="text-xs font-medium text-[#5A4D46]">Recent orders</p>
          <p className="mt-1 tabular-nums text-2xl font-bold text-[#1E1714]">
            {orders.length}
          </p>
          <p className="mt-0.5 text-xs text-[#5A4D46]">Latest 5 logged</p>
        </div>
      </div>

      {/* Attention lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-[#DDD3C6] bg-white">
          <div className="flex items-center justify-between border-b border-[#E5DDD2] px-4 py-3">
            <h2 className="text-sm font-semibold text-[#1E1714]">
              Stock Alerts
            </h2>
            <Link
              href="/products"
              className="text-xs font-medium text-[#9E472A] hover:underline"
            >
              View products →
            </Link>
          </div>
          {lowStock.length === 0 && outOfStock.length === 0 ? (
            <div className="p-4">
              <EmptyState
                title="All stocked up"
                description="No active products are currently low or out of stock."
              />
            </div>
          ) : (
            <ul className="divide-y divide-[#EFEAE2]">
              {[...outOfStock, ...lowStock].slice(0, 8).map((prod) => {
                const level = getStockLevel(prod);
                return (
                  <li
                    key={prod.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#1E1714]">
                        {prod.name}
                      </p>
                      <p className="text-xs text-[#5A4D46]">
                        Threshold: {prod.lowStockThreshold}
                      </p>
                    </div>
                    <Badge tone={level === "out_of_stock" ? "danger" : "warning"}>
                      {prod.stockQty} left
                    </Badge>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-lg border border-[#DDD3C6] bg-white">
          <div className="flex items-center justify-between border-b border-[#E5DDD2] px-4 py-3">
            <h2 className="text-sm font-semibold text-[#1E1714]">
              Recent Orders
            </h2>
            <Link
              href="/orders"
              className="text-xs font-medium text-[#9E472A] hover:underline"
            >
              View all →
            </Link>
          </div>
          {orders.length === 0 ? (
            <div className="p-4">
              <EmptyState
                title="No orders logged yet"
                description="Record WhatsApp and walk-in orders from the Orders page."
              />
            </div>
          ) : (
            <ul className="divide-y divide-[#EFEAE2]">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#1E1714]">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-[#5A4D46]">
                      <span className="font-mono">{order.orderNumber}</span> ·{" "}
                      {order.channel === "whatsapp" ? "WhatsApp" : "Walk-in"} ·{" "}
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <PriceTag amountNgn={order.totalNgn} className="text-xs" />
                    <Badge tone={orderStatusTone(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
