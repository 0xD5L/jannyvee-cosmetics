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
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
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
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Card>
          <CardHeader className="gap-1 pb-3"><CardTitle className="text-sm font-medium text-muted-foreground">Active products</CardTitle></CardHeader>
          <CardContent>
          <p className="tabular-nums text-3xl font-semibold tracking-tight">
            {products.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {publishedCount} published
          </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="gap-1 pb-3"><CardTitle className="text-sm font-medium text-muted-foreground">Low stock</CardTitle></CardHeader>
          <CardContent>
          <p className="tabular-nums text-3xl font-semibold tracking-tight text-warning">
            {lowStock.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">At or below threshold</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="gap-1 pb-3"><CardTitle className="text-sm font-medium text-muted-foreground">Out of stock</CardTitle></CardHeader>
          <CardContent>
          <p className="tabular-nums text-3xl font-semibold tracking-tight text-destructive">
            {outOfStock.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Needs restock</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="gap-1 pb-3"><CardTitle className="text-sm font-medium text-muted-foreground">Recent orders</CardTitle></CardHeader>
          <CardContent>
          <p className="tabular-nums text-3xl font-semibold tracking-tight">
            {orders.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Latest 5 logged</p>
          </CardContent>
        </Card>
      </div>

      {/* Attention lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b py-4">
            <h2 className="text-sm font-semibold text-[#1E1714]">
              Stock Alerts
            </h2>
            <Link
              href="/products"
              className="text-xs font-medium text-[#9E472A] hover:underline"
            >
              View products →
            </Link>
          </CardHeader>
          {lowStock.length === 0 && outOfStock.length === 0 ? (
            <CardContent className="pt-4">
              <EmptyState
                title="All stocked up"
                description="No active products are currently low or out of stock."
              />
            </CardContent>
          ) : (
            <ul className="divide-y">
              {[...outOfStock, ...lowStock].slice(0, 8).map((prod) => {
                const level = getStockLevel(prod);
                return (
                  <li
                    key={prod.id}
                    className="flex items-center justify-between gap-3 px-6 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                        {prod.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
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
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b py-4">
            <h2 className="text-sm font-semibold text-[#1E1714]">
              Recent Orders
            </h2>
            <Link
              href="/orders"
              className="text-xs font-medium text-[#9E472A] hover:underline"
            >
              View all →
            </Link>
          </CardHeader>
          {orders.length === 0 ? (
            <CardContent className="pt-4">
              <EmptyState
                title="No orders logged yet"
                description="Record WhatsApp and walk-in orders from the Orders page."
              />
            </CardContent>
          ) : (
            <ul className="divide-y">
              {orders.map((order) => (
                <li
                  key={order.id}
                    className="flex items-center justify-between gap-3 px-6 py-3 text-sm"
                >
                  <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                      {order.customerName}
                    </p>
                      <p className="text-xs text-muted-foreground">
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
        </Card>
      </div>
    </div>
  );
}
