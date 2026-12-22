"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@jannyvee/ui/lib/utils";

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
        "relative overflow-hidden bg-muted",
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
          className={cn("size-full object-cover", imgClassName)}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex size-full flex-col items-center justify-center gap-1.5 p-4 text-center text-muted-foreground"
        >
          <ImageOff className="size-5 opacity-60" aria-hidden="true" />
          <span className="line-clamp-2 text-xs">{alt}</span>
        </div>
      )}
    </div>
  );
}
