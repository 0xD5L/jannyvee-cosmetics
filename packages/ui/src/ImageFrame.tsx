"use client";

import { useState } from "react";
import { cn } from "./cn";

export interface ImageFrameProps {
  src?: string;
  alt: string;
  aspect?: "square" | "portrait" | "wide";
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const aspectClasses: Record<NonNullable<ImageFrameProps["aspect"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/10]",
};

export function ImageFrame({
  src,
  alt,
  aspect = "portrait",
  className,
  imgClassName,
  priority = false,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-[#F1EBE1] border border-[#E5DDD2]",
        aspectClasses[aspect],
        className
      )}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[#5A4D46]"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-[#8C6B2F]">
            No image
          </span>
          <span className="mt-1 line-clamp-2 text-xs text-[#5A4D46]">{alt}</span>
        </div>
      )}
    </div>
  );
}
