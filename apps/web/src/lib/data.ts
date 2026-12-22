import {
  createRepositories,
  resolveDataAdapterMode,
  type DataRepositories,
} from "@jannyvee/shared";

let cachedRepositories: DataRepositories | null = null;

/**
 * Single data-access entry point for the customer storefront.
 * UI components talk strictly to repository interfaces in @jannyvee/shared.
 */
export function getRepositories(): DataRepositories {
  if (!cachedRepositories) {
    const mode = resolveDataAdapterMode(process.env.NEXT_PUBLIC_DATA_ADAPTER);
    cachedRepositories = createRepositories(mode);
  }
  return cachedRepositories;
}
