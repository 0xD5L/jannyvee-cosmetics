"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Upload, X } from "lucide-react";
import {
  generateId,
  parseNgnInput,
  type Category,
  type CreateProductInput,
  type Product,
  type ProductImage,
  type ProductStatus,
} from "@jannyvee/shared";
import {
  Button,
  ImageFrame,
  Input,
  Label,
  Select,
  Textarea,
} from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";

export function ProductFormModal({
  open,
  product,
  categories,
  defaultLowStock,
  onSave,
  onClose,
}: {
  open: boolean;
  product: Product | null;
  categories: Category[];
  defaultLowStock: number;
  onSave: (input: CreateProductInput, editingId: string | null) => Promise<void>;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [priceText, setPriceText] = useState("");
  const [stockText, setStockText] = useState("0");
  const [lowStockText, setLowStockText] = useState(String(defaultLowStock));
  const [status, setStatus] = useState<ProductStatus>("published");
  const [featured, setFeatured] = useState(false);
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [uploadedImage, setUploadedImage] = useState<ProductImage | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (product) {
      setName(product.name);
      setCategoryId(product.categoryId);
      setPriceText(String(product.priceNgn));
      setStockText(String(product.stockQty));
      setLowStockText(String(product.lowStockThreshold));
      setStatus(product.status);
      setFeatured(product.featured);
      setShortDescription(product.shortDescription);
      setDescription(product.description);
      const firstImg = product.images[0];
      setImageUrl(firstImg?.url ?? "");
      setImageAlt(firstImg?.alt ?? "");
      setUploadedImage(firstImg ?? null);
    } else {
      setName("");
      setCategoryId(categories[0]?.id ?? "");
      setPriceText("");
      setStockText("10");
      setLowStockText(String(defaultLowStock));
      setStatus("draft");
      setFeatured(false);
      setShortDescription("");
      setDescription("");
      setImageUrl("");
      setImageAlt("");
      setUploadedImage(null);
    }
  }, [open, product, categories, defaultLowStock]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const targetId = product?.id ?? "draft";
      const uploaded = await getRepositories().media.uploadProductImage(
        file,
        targetId
      );
      setUploadedImage(uploaded);
      setImageUrl(uploaded.url);
      if (!imageAlt.trim()) {
        setImageAlt(uploaded.alt);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not preview image file."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const parsedPrice = parseNgnInput(priceText);
    if (parsedPrice === null) {
      setError("Enter a valid price in Nigerian Naira (NGN).");
      return;
    }

    const stockQty = Number.parseInt(stockText, 10);
    const lowStockThreshold = Number.parseInt(lowStockText, 10);
    if (Number.isNaN(stockQty) || stockQty < 0) {
      setError("Stock quantity must be 0 or greater.");
      return;
    }
    if (Number.isNaN(lowStockThreshold) || lowStockThreshold < 0) {
      setError("Low stock threshold must be 0 or greater.");
      return;
    }

    const trimmedUrl = imageUrl.trim();
    const images: ProductImage[] = trimmedUrl
      ? [
          {
            id: uploadedImage?.url === trimmedUrl ? uploadedImage.id : generateId("img"),
            url: trimmedUrl,
            alt: imageAlt.trim() || name.trim() || "Product image",
            storagePath:
              uploadedImage?.url === trimmedUrl
                ? uploadedImage.storagePath
                : undefined,
          },
        ]
      : [];

    setSaving(true);
    try {
      await onSave(
        {
          name: name.trim(),
          categoryId,
          priceNgn: parsedPrice,
          stockQty,
          lowStockThreshold,
          status,
          featured,
          shortDescription: shortDescription.trim(),
          description: description.trim(),
          images,
          isPlaceholder: false,
        },
        product?.id ?? null
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center"
    >
      <div
        className="fixed inset-0 bg-[#1E1714]/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 my-6 w-full max-w-2xl rounded-lg border border-[#DDD3C6] bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[#DDD3C6] px-5 py-3.5">
          <h2 id="product-modal-title" className="text-base font-semibold text-[#1E1714]">
            {product ? "Edit Product" : "New Product"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded p-1 text-[#5A4D46] hover:bg-[#F1EBE1] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
          {error ? (
            <p
              role="alert"
              className="rounded-md border border-[#ECC5C5] bg-[#FBEAEA] px-3 py-2 text-xs text-[#842020]"
            >
              {error}
            </p>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="prod-name">Product name *</Label>
              <Input
                id="prod-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Daily Facial Cleanser 200ml"
              />
            </div>

            <div>
              <Label htmlFor="prod-category">Category *</Label>
              <Select
                id="prod-category"
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="prod-price">Price (NGN) *</Label>
              <Input
                id="prod-price"
                required
                inputMode="numeric"
                value={priceText}
                onChange={(e) => setPriceText(e.target.value)}
                placeholder="6500"
              />
            </div>

            <div>
              <Label htmlFor="prod-stock">Stock quantity *</Label>
              <Input
                id="prod-stock"
                required
                type="number"
                min={0}
                step={1}
                value={stockText}
                onChange={(e) => setStockText(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="prod-low-stock">Low stock threshold *</Label>
              <Input
                id="prod-low-stock"
                required
                type="number"
                min={0}
                step={1}
                value={lowStockText}
                onChange={(e) => setLowStockText(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="prod-status">Publish status</Label>
              <Select
                id="prod-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
              >
                <option value="draft">Draft (hidden from store)</option>
                <option value="published">Published (visible)</option>
                <option value="archived">Archived</option>
              </Select>
            </div>

            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm text-[#1E1714] cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#9E472A]"
                />
                Feature on home page
              </label>
            </div>
          </div>

          <div>
            <Label htmlFor="prod-short-desc">Short description</Label>
            <Input
              id="prod-short-desc"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Concise one-line summary"
            />
          </div>

          <div>
            <Label htmlFor="prod-desc">Full description</Label>
            <Textarea
              id="prod-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Size, notes, or details verified by the store…"
            />
          </div>

          {/* Image preview & upload */}
          <div className="rounded-md border border-[#DDD3C6] bg-[#FAF7F2] p-4">
            <p className="text-sm font-medium text-[#1E1714]">Product image</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-[110px_1fr]">
              <ImageFrame
                src={imageUrl || undefined}
                alt={imageAlt || name || "Product preview"}
                aspect="portrait"
              />
              <div className="space-y-3">
                <div>
                  <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-md border border-[#B9AC9C] bg-white px-3 text-xs font-medium text-[#1E1714] hover:bg-[#F1EBE1]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {uploading ? "Processing…" : "Upload image (JPEG/PNG/WebP ≤ 2 MB)"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                      disabled={uploading}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#5A4D46]">
                    In mock mode images are stored as local data URLs in browser
                    storage (use small files).
                  </p>
                </div>
                <div>
                  <Label htmlFor="prod-img-url" className="text-xs">
                    Or paste image URL / path
                  </Label>
                  <Input
                    id="prod-img-url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://... or /placeholders/..."
                  />
                </div>
                <div>
                  <Label htmlFor="prod-img-alt" className="text-xs">
                    Alt text (accessibility)
                  </Label>
                  <Input
                    id="prod-img-alt"
                    value={imageAlt}
                    onChange={(e) => setImageAlt(e.target.value)}
                    placeholder="Describe the product image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-[#DDD3C6] px-5 py-3.5">
          <Button variant="outline" size="sm" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={saving || uploading}>
            {saving ? "Saving…" : product ? "Save changes" : "Create product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
