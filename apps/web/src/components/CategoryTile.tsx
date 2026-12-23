import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@jannyvee/shared";
import { motion } from "motion/react";
import { interactionTransition, revealVariants } from "@/lib/motion";

export function CategoryTile({ category }: { category: Category }) {
  const displayName = category.name.replace(/^\[Placeholder\]\s*/i, "");

  return (
    <motion.div variants={revealVariants} whileHover={{ y: -3 }} whileTap={{ scale: 0.99 }} transition={interactionTransition}>
    <Link
      href={`/shop?category=${encodeURIComponent(category.id)}`}
      className="group flex flex-col justify-between rounded-lg border border-[#DDD3C6] bg-white p-5 transition-colors hover:border-[#9E472A] hover:bg-[#FAF7F2]"
    >
      <div className="flex items-start justify-between gap-2">
        {category.isPlaceholder ? (
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C6B2F]">
            Placeholder
          </span>
        ) : (
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C6B2F]">
            Category
          </span>
        )}
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#5A4D46] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9E472A]"
          aria-hidden="true"
        />
      </div>
      <div className="mt-5">
        <h3 className="font-display text-2xl font-semibold leading-tight text-[#1E1714] group-hover:text-[#9E472A]">
          {displayName}
        </h3>
        {category.description ? (
          <p className="mt-1.5 line-clamp-2 text-xs text-[#5A4D46]">
            {category.description}
          </p>
        ) : null}
      </div>
    </Link>
    </motion.div>
  );
}
