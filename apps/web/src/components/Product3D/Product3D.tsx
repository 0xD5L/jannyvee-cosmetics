
"use client";

import {
  Component,
  Suspense,
  useState,
  useEffect,
  useRef,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { motionDurations } from "@/lib/motion";
import { ProductScene } from "./ProductScene";

interface Variant {
  name: string;
  liquid: string;
  accent: string;
  swatch: string;
}

interface Product3DProps {
  brandName?: string;
  productName?: string;
}

const variants: Variant[] = [
  {
    name: "Fresh Aqua",
    liquid: "#7DC8D9",
    accent: "#3E9EB8",
    swatch: "#7DC8D9",
  },
  {
    name: "Botanical",
    liquid: "#A7C99C",
    accent: "#739C70",
    swatch: "#A7C99C",
  },
  {
    name: "Rose",
    liquid: "#E6A6A5",
    accent: "#BD777C",
    swatch: "#E6A6A5",
  },
];

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D product rendering failed:", error, info);
  }

  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function StaticBottleFallback() {
  return (
    <div
      className="flex h-full min-h-[340px] items-center justify-center"
      role="img"
      aria-label="Illustration of a white skincare pump bottle"
    >
      <div className="relative flex h-[280px] w-[145px] flex-col items-center">
        <div className="h-9 w-16 rounded-t-lg border border-white/70 bg-white shadow-md" />
        <div className="h-5 w-24 rounded-full bg-[#C9B88F] shadow-sm" />
        <div className="relative h-[225px] w-[145px] rounded-[28px] border border-white/80 bg-gradient-to-r from-white via-[#F2F2EF] to-[#DADDDC] shadow-xl">
          <div className="absolute inset-x-3 top-16 rounded-md border border-[#DDD7CB] bg-[#F8F7F3] px-2 py-5 text-center">
            <p className="font-serif text-sm font-semibold tracking-wider text-[#173E67]">
              JANNYVEE
            </p>
            <p className="mt-3 font-serif text-lg text-[#1E1714]">
              DAILY
              <br />
              CLEANSER
            </p>
            <p className="mt-2 text-[9px] text-[#8C6B2F]">
              FACIAL CARE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Product3D({
  brandName = "JANNYVEE",
  productName = "DAILY CLEANSER",
}: Product3DProps) {
  const [selected, setSelected] = useState(0);
  const [pumpKey, setPumpKey] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const visible = useInView(containerRef, {
    once: false,
    amount: 0.15,
  });

  const reducedMotion = Boolean(useReducedMotion());

  const variant = variants[selected]!;

  useEffect(() => {
    setLoaded(false);
  }, [selected]);

  return (
    <section
      ref={containerRef}
      className="relative mx-auto w-full max-w-[560px]"
      aria-label="Interactive 3D facial cleanser product"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: motionDurations.slow, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent"
      >
        <div className="absolute left-5 top-5 z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D8C49A]">
            Skincare collection
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
            {productName}
          </h2>
          <p className="mt-1 text-xs text-white/65">{brandName}</p>
        </div>

        <div className="relative h-[390px] w-full sm:h-[460px]">
          {!loaded && (
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#D8C49A]" />
              <span className="sr-only">Loading 3D product</span>
            </div>
          )}

          {visible && (
            <WebGLErrorBoundary fallback={<StaticBottleFallback />}>
              <Suspense fallback={<StaticBottleFallback />}>
                <ProductScene
                  liquidColor={variant.liquid}
                  accentColor={variant.accent}
                  pumpKey={pumpKey}
                  reducedMotion={reducedMotion}
                  onLoaded={() => setLoaded(true)}
                />
              </Suspense>
            </WebGLErrorBoundary>
          )}

          {!visible && <StaticBottleFallback />}
        </div>

        <div className="relative z-10 border-t border-white/10 bg-black/10 px-5 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-white/70">
                Select a colour
              </p>

              <div className="mt-3 flex items-center gap-3">
                {variants.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-label={`Select ${item.name} colour`}
                    aria-pressed={selected === index}
                    className={`h-8 w-8 rounded-full border-2 transition-transform ${
                      selected === index
                        ? "scale-110 border-white"
                        : "border-white/30 hover:scale-105"
                    }`}
                    style={{ backgroundColor: item.swatch }}
                  />
                ))}
                <span className="ml-1 text-xs text-white/75" aria-live="polite">
                  {variant.name}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPumpKey((value) => value + 1)}
              className="rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#173E67] shadow-lg transition hover:bg-[#EDEBE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C49A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17120D]"
              aria-label="Press cleanser pump to dispense foam"
            >
              Press pump
            </button>
          </div>

          <p className="mt-4 text-[11px] text-white/55">
            Drag horizontally to rotate the bottle.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
