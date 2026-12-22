"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  formatNgn,
  parseNgnInput,
  type CreateOrderInput,
  type OrderChannel,
  type OrderStatus,
  type Product,
} from "@jannyvee/shared";
import {
  Button,
  Input,
  Label,
  Select,
  Textarea,
} from "@jannyvee/ui";

interface DraftLine {
  key: string;
  productId?: string;
  name: string;
  priceText: string;
  quantity: number;
}

export function OrderFormModal({
  open,
  products,
  onSave,
  onClose,
}: {
  open: boolean;
  products: Product[];
  onSave: (input: CreateOrderInput) => Promise<void>;
  onClose: () => void;
}) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [channel, setChannel] = useState<OrderChannel>("whatsapp");
  const [status, setStatus] = useState<OrderStatus>("pending");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<DraftLine[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setCustomerName("");
    setCustomerPhone("");
    setChannel("whatsapp");
    setStatus("pending");
    setNotes("");
    const first = products[0];
    setLines([
      {
        key: "line_0",
        productId: first?.id,
        name: first?.name ?? "",
        priceText: first ? String(first.priceNgn) : "",
        quantity: 1,
      },
    ]);
  }, [open, products]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const estimatedTotal = lines.reduce((sum, line) => {
    const unit = parseNgnInput(line.priceText) ?? 0;
    return sum + unit * Math.max(1, line.quantity);
  }, 0);

  const handleSelectProduct = (key: string, productId: string) => {
    const selected = products.find((p) => p.id === productId);
    setLines((prev) =>
      prev.map((line) =>
        line.key === key
          ? {
              ...line,
              productId: selected?.id,
              name: selected?.name ?? "",
              priceText: selected ? String(selected.priceNgn) : "",
            }
          : line
      )
    );
  };

  const handleAddLine = () => {
    setLines((prev) => [
      ...prev,
      {
        key: `line_${Date.now()}_${prev.length}`,
        name: "",
        priceText: "",
        quantity: 1,
      },
    ]);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const parsedItems = [];
    for (const line of lines) {
      const unitPriceNgn = parseNgnInput(line.priceText);
      if (!line.name.trim() || unitPriceNgn === null || line.quantity <= 0) {
        setError("Every order item needs a name, valid NGN price, and quantity ≥ 1.");
        return;
      }
      parsedItems.push({
        productId: line.productId,
        name: line.name.trim(),
        unitPriceNgn,
        quantity: line.quantity,
      });
    }

    setSaving(true);
    try {
      await onSave({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim() || undefined,
        channel,
        status,
        items: parsedItems,
        notes: notes.trim() || undefined,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save order.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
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
          <h2 id="order-modal-title" className="text-base font-semibold text-[#1E1714]">
            Log Manual Order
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
            <div>
              <Label htmlFor="ord-customer">Customer name *</Label>
              <Input
                id="ord-customer"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Name or walk-in label"
              />
            </div>
            <div>
              <Label htmlFor="ord-phone">Customer phone (optional)</Label>
              <Input
                id="ord-phone"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="e.g. 0803 000 0000"
              />
            </div>
            <div>
              <Label htmlFor="ord-channel">Channel</Label>
              <Select
                id="ord-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value as OrderChannel)}
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="walk_in">Walk-in</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="ord-status">Initial status</Label>
              <Select
                id="ord-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="ready">Ready for pickup</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </Select>
            </div>
          </div>

          <div className="space-y-3 rounded-md border border-[#DDD3C6] bg-[#FAF7F2] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#1E1714]">Order items</p>
              <Button variant="outline" size="sm" onClick={handleAddLine}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add item
              </Button>
            </div>

            {lines.map((line) => (
              <div
                key={line.key}
                className="grid gap-2 rounded-md border border-[#E5DDD2] bg-white p-3 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <Label className="text-xs">Pick from catalogue</Label>
                  <Select
                    value={line.productId ?? ""}
                    onChange={(e) => handleSelectProduct(line.key, e.target.value)}
                  >
                    <option value="">Custom item…</option>
                    {products.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name} ({formatNgn(prod.priceNgn)})
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="sm:col-span-3">
                  <Label className="text-xs">Item label</Label>
                  <Input
                    value={line.name}
                    onChange={(e) =>
                      setLines((prev) =>
                        prev.map((l) =>
                          l.key === line.key ? { ...l, name: e.target.value } : l
                        )
                      )
                    }
                    placeholder="Item name"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-xs">Price</Label>
                  <Input
                    inputMode="numeric"
                    value={line.priceText}
                    onChange={(e) =>
                      setLines((prev) =>
                        prev.map((l) =>
                          l.key === line.key
                            ? { ...l, priceText: e.target.value }
                            : l
                        )
                      )
                    }
                    placeholder="0"
                  />
                </div>
                <div className="flex items-end gap-1.5 sm:col-span-2">
                  <div className="flex-1">
                    <Label className="text-xs">Qty</Label>
                    <Input
                      type="number"
                      min={1}
                      step={1}
                      value={line.quantity}
                      onChange={(e) =>
                        setLines((prev) =>
                          prev.map((l) =>
                            l.key === line.key
                              ? {
                                  ...l,
                                  quantity: Math.max(
                                    1,
                                    Number.parseInt(e.target.value, 10) || 1
                                  ),
                                }
                              : l
                          )
                        )
                      }
                    />
                  </div>
                  {lines.length > 1 ? (
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() =>
                        setLines((prev) => prev.filter((l) => l.key !== line.key))
                      }
                      className="mb-1 inline-flex h-10 w-9 items-center justify-center rounded-md text-[#5A4D46] hover:bg-[#FBEAEA] hover:text-[#842020] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-1 text-sm font-semibold text-[#1E1714]">
              <span>Order total</span>
              <span className="tabular-nums">{formatNgn(estimatedTotal)}</span>
            </div>
          </div>

          <div>
            <Label htmlFor="ord-notes">Notes (optional)</Label>
            <Textarea
              id="ord-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Pickup note, shade requested, etc."
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-[#DDD3C6] px-5 py-3.5">
          <Button variant="outline" size="sm" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={saving}>
            {saving ? "Saving…" : "Save order"}
          </Button>
        </div>
      </form>
    </div>
  );
}
