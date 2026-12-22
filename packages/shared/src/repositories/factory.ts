import type { DataAdapterMode } from "../types/common";
import type { DataRepositories } from "./interfaces";
import { createMockRepositories } from "./mock";

export function resolveDataAdapterMode(raw?: string): DataAdapterMode {
  if (raw?.trim().toLowerCase() === "firebase") {
    return "firebase";
  }
  return "mock";
}

export function createRepositories(mode: DataAdapterMode = "mock"): DataRepositories {
  if (mode === "firebase") {
    throw new Error(
      "Firebase adapter is not enabled yet. Set NEXT_PUBLIC_DATA_ADAPTER=mock or complete Phase 2 setup."
    );
  }
  return createMockRepositories();
}
