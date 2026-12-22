import { formatNgn } from "@jannyvee/shared";
import { cn } from "@jannyvee/ui/lib/utils";

export function PriceTag({
  amountNgn,
  className,
}: {
  amountNgn: number;
  className?: string;
}) {
  return (
    <span className={cn("tabular-nums font-semibold text-foreground", className)}>
      {formatNgn(amountNgn)}
    </span>
  );
}
