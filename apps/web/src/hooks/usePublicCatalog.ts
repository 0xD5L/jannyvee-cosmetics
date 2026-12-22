"use client";

import { useEffect, useState } from "react";
import type {
  Category,
  ListProductsFilter,
  Product,
  PublicSettings,
} from "@jannyvee/shared";
import { SEED_SETTINGS } from "@jannyvee/shared";
import { getRepositories } from "@/lib/data";

export function usePublicSettings() {
  const [settings, setSettings] = useState<PublicSettings>(SEED_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const repo = getRepositories().settings;
    let active = true;
    setLoading(true);
    setError(null);

    if (repo.subscribePublic) {
      const unsubscribe = repo.subscribePublic(
        (data) => {
          if (!active) return;
          setSettings(data);
          setLoading(false);
        },
        (err) => {
          if (!active) return;
          setError(err.message || "Could not load store details.");
          setLoading(false);
        }
      );
      return () => {
        active = false;
        unsubscribe();
      };
    }

    repo
      .getPublic()
      .then((data) => {
        if (!active) return;
        setSettings(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Could not load store details."
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return {
    settings,
    loading,
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}

export function usePublicCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const repo = getRepositories().categories;
    let active = true;
    setLoading(true);
    setError(null);

    if (repo.subscribePublic) {
      const unsubscribe = repo.subscribePublic(
        (data) => {
          if (!active) return;
          setCategories(data);
          setLoading(false);
        },
        (err) => {
          if (!active) return;
          setError(err.message || "Could not load categories.");
          setLoading(false);
        }
      );
      return () => {
        active = false;
        unsubscribe();
      };
    }

    repo
      .listPublic()
      .then((data) => {
        if (!active) return;
        setCategories(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Could not load categories."
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return {
    categories,
    loading,
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}

export function usePublicProducts(filter?: ListProductsFilter) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const search = filter?.search ?? "";
  const categoryId = filter?.categoryId ?? "";
  const sort = filter?.sort ?? "featured";
  const featuredOnly = filter?.featuredOnly ?? false;

  useEffect(() => {
    const repo = getRepositories().products;
    const stableFilter: ListProductsFilter = {
      search: search || undefined,
      categoryId: categoryId || undefined,
      sort,
      featuredOnly: featuredOnly || undefined,
    };
    let active = true;
    setLoading(true);
    setError(null);

    if (repo.subscribePublic) {
      const unsubscribe = repo.subscribePublic(
        (data) => {
          if (!active) return;
          setProducts(data);
          setLoading(false);
        },
        (err) => {
          if (!active) return;
          setError(err.message || "Could not load products.");
          setLoading(false);
        },
        stableFilter
      );
      return () => {
        active = false;
        unsubscribe();
      };
    }

    repo
      .listPublic(stableFilter)
      .then((data) => {
        if (!active) return;
        setProducts(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Could not load products."
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search, categoryId, sort, featuredOnly, attempt]);

  return {
    products,
    loading,
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}
