"use client";

import { useEffect, useState } from "react";
import { Archive, Pencil, Plus, RotateCcw, Search } from "lucide-react";
import {
  getStockLevel,
  type Category,
  type CreateProductInput,
  type Product,
} from "@jannyvee/shared";
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  ImageFrame,
  Input,
  LoadingState,
  PriceTag,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@jannyvee/ui";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ProductFormModal } from "@/components/ProductFormModal";
import { getRepositories } from "@/lib/data";
import { useAdminUiStore } from "@/store/ui-store";

export default function AdminProductsPage() {
  const pushToast = useAdminUiStore((state) => state.pushToast);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [defaultLowStock, setDefaultLowStock] = useState(5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [viewFilter, setViewFilter] = useState<"active" | "archived" | "all">("active");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmArchive, setConfirmArchive] = useState<Product | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const repos = getRepositories();
    Promise.all([
      repos.products.listAll({ includeArchived: true }),
      repos.categories.listAll(),
      repos.settings.getPublic(),
    ])
      .then(([prodList, catList, settings]) => {
        if (!active) return;
        setProducts(prodList);
        setCategories(catList);
        setDefaultLowStock(settings.lowStockDefault);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load products.");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);
  const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

  const filtered = products.filter((prod) => {
    if (viewFilter === "active" && prod.status === "archived") return false;
    if (viewFilter === "archived" && prod.status !== "archived") return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        prod.name.toLowerCase().includes(q) ||
        prod.slug.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleSave = async (input: CreateProductInput, editingId: string | null) => {
    const repo = getRepositories().products;
    if (editingId) {
      await repo.update(editingId, input);
      pushToast("success", "Product updated.");
    } else {
      await repo.create(input);
      pushToast("success", "Product created.");
    }
    reload();
  };

  const handleArchive = async () => {
    if (!confirmArchive) return;
    setBusyId(confirmArchive.id);
    try {
      await getRepositories().products.archive(confirmArchive.id);
      pushToast("success", `Archived "${confirmArchive.name}".`);
      setConfirmArchive(null);
      reload();
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Could not archive product."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleRestore = async (product: Product) => {
    setBusyId(product.id);
    try {
      await getRepositories().products.restore(product.id);
      pushToast("success", `Restored "${product.name}" as draft.`);
      reload();
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Could not restore product."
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
            Products
          </h1>
          <p className="mt-0.5 text-sm text-[#5A4D46]">
            Create, edit, archive, and track stock and NGN pricing.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Product
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-8">
          <label htmlFor="admin-prod-search" className="sr-only">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A4D46]"
            aria-hidden="true"
          />
          <Input
            id="admin-prod-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter products by name…"
            className="pl-9"
          />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="admin-prod-view" className="sr-only">
            Filter by status
          </label>
          <Select
            id="admin-prod-view"
            value={viewFilter}
            onChange={(e) =>
              setViewFilter(e.target.value as "active" | "archived" | "all")
            }
          >
            <option value="active">Active (draft &amp; published)</option>
            <option value="archived">Archived only</option>
            <option value="all">All products</option>
          </Select>
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading products…" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No products match"
          description="Create a new product or adjust your search and status filter."
        />
      ) : (
        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <Table className="min-w-[680px]">
              <TableHeader className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <TableRow>
                  <TableHead>Product</TableHead><TableHead>Category</TableHead><TableHead>Price</TableHead><TableHead>Stock</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((prod) => {
                  const stockLevel = getStockLevel(prod);
                  return (
                    <TableRow key={prod.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 shrink-0">
                            <ImageFrame
                              src={prod.images[0]?.url}
                              alt={prod.images[0]?.alt ?? prod.name}
                              aspect="portrait"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="max-w-[240px] truncate font-medium text-[#1E1714]">
                              {prod.name}
                            </p>
                            {prod.featured ? (
                              <span className="text-[11px] font-medium text-[#8C6B2F]">
                                Featured on home
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {categoryNameById.get(prod.categoryId) ?? "Unassigned"}
                      </TableCell>
                      <TableCell>
                        <PriceTag amountNgn={prod.priceNgn} className="text-sm" />
                      </TableCell>
                      <TableCell>
                        <Badge
                          tone={
                            stockLevel === "out_of_stock"
                              ? "danger"
                              : stockLevel === "low_stock"
                              ? "warning"
                              : "success"
                          }
                        >
                          {prod.stockQty} in stock
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          tone={
                            prod.status === "published"
                              ? "accent"
                              : prod.status === "archived"
                              ? "neutral"
                              : "warning"
                          }
                        >
                          {prod.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            aria-label={`Edit ${prod.name}`}
                            onClick={() => {
                              setEditing(prod);
                              setModalOpen(true);
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </Button>
                          {prod.status === "archived" ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              disabled={busyId === prod.id}
                              onClick={() => handleRestore(prod)}
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              Restore
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              disabled={busyId === prod.id}
                              aria-label={`Archive ${prod.name}`}
                              onClick={() => setConfirmArchive(prod)}
                            >
                              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
        </div>
      )}

      <ProductFormModal
        open={modalOpen}
        product={editing}
        categories={categories}
        defaultLowStock={defaultLowStock}
        onSave={handleSave}
        onClose={() => setModalOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(confirmArchive)}
        title="Archive product?"
        description={`"${confirmArchive?.name ?? ""}" will be hidden from the storefront catalogue. You can restore it later from the Archived filter.`}
        confirmLabel="Archive"
        busy={busyId !== null}
        onConfirm={handleArchive}
        onCancel={() => setConfirmArchive(null)}
      />
    </div>
  );
}
