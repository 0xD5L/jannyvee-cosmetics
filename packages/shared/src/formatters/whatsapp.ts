import { formatNgn } from "./currency";
import { formatWhatsAppHref } from "./phone";

export interface BagCheckoutItem {
  name: string;
  quantity: number;
  unitPriceNgn: number;
  isPlaceholder?: boolean;
}

export interface WhatsAppCheckoutParams {
  storeName: string;
  whatsappNumber: string;
  items: BagCheckoutItem[];
  customerName?: string;
  note?: string;
}

export function buildWhatsAppOrderMessage(params: WhatsAppCheckoutParams): string {
  const lines: string[] = [
    `Hello ${params.storeName}, I would like to inquire about ordering:`,
    "",
  ];

  let total = 0;
  params.items.forEach((item, index) => {
    const lineTotal = item.unitPriceNgn * item.quantity;
    total += lineTotal;
    lines.push(
      `${index + 1}. ${item.name} × ${item.quantity} — ${formatNgn(lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`Estimated total: ${formatNgn(total)}`);
  if (params.customerName?.trim()) {
    lines.push(`Name: ${params.customerName.trim()}`);
  }
  if (params.note?.trim()) {
    lines.push(`Note: ${params.note.trim()}`);
  }
  lines.push("");
  lines.push("Please confirm availability and pickup/delivery details.");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(params: WhatsAppCheckoutParams): string {
  return formatWhatsAppHref(
    params.whatsappNumber,
    buildWhatsAppOrderMessage(params)
  );
}
