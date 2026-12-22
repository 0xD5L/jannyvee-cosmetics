import { formatNgn } from "@jannyvee/shared";
import { cn } from "./cn";

export function PriceTag({
  amountNgn,
  className,
}: {
  amountNgn: number;
  className?: string;
}) {
  return (
    <span className={cn("tabular-nums font-semibold text-[#1E1714]", className)}>
      {formatNgn(amountNgn)}
    </span>
  );
}
