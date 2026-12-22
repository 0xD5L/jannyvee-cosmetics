"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Check, Eye, EyeOff, Pencil, Plus, X } from "lucide-react";
import type { Category } from "@jannyvee/shared";
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  Input,
  Label,
  LoadingState,
} from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";
import { useAdminUiStore } from "@/store/ui-store";

export default function AdminCategoriesPage() {
  const pushToast = useAdminUiStore((state) => state.pushToast);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getRepositories()
      .categories.listAll()
      .then((list) => {
        if (!active) return;
        setCategories(list);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load categories."
        );
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  const handleCreate = async (event: FormEvent) => {
    event.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      await getRepositories().categories.create({
        name: newName.trim(),
        description: newDesc.trim() || undefined,
      });
      setNewName("");
      setNewDesc("");
      pushToast("success", "Category created.");
      reload();
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Failed to create category."
      );
    } finally {
      setCreating(false);
    }
  };

  const handleRename = async (id: string) => {
    if (!editName.trim()) return;
    setBusyId(id);
    try {
      await getRepositories().categories.rename(id, { name: editName.trim() });
      setEditingId(null);
      pushToast("success", "Category renamed.");
      reload();
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Failed to rename category."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= categories.length) return;
    const reordered = [...categories];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(target, 0, moved);
    setCategories(reordered);
    try {
      await getRepositories().categories.reorder(reordered.map((c) => c.id));
      pushToast("success", "Category order saved.");
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Could not reorder categories."
      );
      reload();
    }
  };

  const handleToggleVisibility = async (category: Category) => {
    setBusyId(category.id);
    try {
      await getRepositories().categories.setVisibility(
        category.id,
        !category.isVisible
      );
      pushToast(
        "success",
        category.isVisible ? "Category hidden." : "Category visible."
      );
      reload();
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Could not update visibility."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E1714]">
          Categories
        </h1>
        <p className="mt-0.5 text-sm text-[#5A4D46]">
          Create, rename, toggle visibility, and reorder storefront categories.
        </p>
      </div>

      {/* Create form */}
      <form
        onSubmit={handleCreate}
        className="grid gap-3 rounded-lg border border-[#DDD3C6] bg-white p-4 sm:grid-cols-12 sm:items-end"
      >
        <div className="sm:col-span-4">
          <Label htmlFor="cat-new-name">New category name *</Label>
          <Input
            id="cat-new-name"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Sun Care"
          />
        </div>
        <div className="sm:col-span-6">
          <Label htmlFor="cat-new-desc">Description (optional)</Label>
          <Input
            id="cat-new-desc"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Short summary shown on category cards"
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" variant="primary" fullWidth disabled={creating}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </Button>
        </div>
      </form>

      {loading ? (
        <LoadingState label="Loading categories…" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Add your first category above to organise products."
        />
      ) : (
        <ul className="divide-y divide-[#EFEAE2] rounded-lg border border-[#DDD3C6] bg-white">
          {categories.map((cat, idx) => (
            <li
              key={cat.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
            >
              <div className="min-w-0 flex-1">
                {editingId === cat.id ? (
                  <div className="flex max-w-md items-center gap-2">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      aria-label="Rename category"
                      autoFocus
                    />
                    <Button
                      size="sm"
                      variant="primary"
                      aria-label="Save category name"
                      disabled={busyId === cat.id}
                      onClick={() => handleRename(cat.id)}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label="Cancel rename"
                      onClick={() => setEditingId(null)}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tabular-nums text-xs text-[#786A62]">
                        #{idx + 1}
                      </span>
                      <span className="font-medium text-[#1E1714]">
                        {cat.name}
                      </span>
                      {cat.isPlaceholder ? (
                        <Badge tone="neutral">Placeholder</Badge>
                      ) : null}
                      {!cat.isVisible ? (
                        <Badge tone="warning">Hidden</Badge>
                      ) : null}
                    </div>
                    {cat.description ? (
                      <p className="mt-0.5 text-xs text-[#5A4D46]">
                        {cat.description}
                      </p>
                    ) : null}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={idx === 0}
                  aria-label={`Move ${cat.name} up`}
                  onClick={() => handleMove(idx, -1)}
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={idx === categories.length - 1}
                  aria-label={`Move ${cat.name} down`}
                  onClick={() => handleMove(idx, 1)}
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Rename ${cat.name}`}
                  onClick={() => {
                    setEditingId(cat.id);
                    setEditName(cat.name);
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={busyId === cat.id}
                  aria-label={
                    cat.isVisible
                      ? `Hide ${cat.name}`
                      : `Show ${cat.name}`
                  }
                  onClick={() => handleToggleVisibility(cat)}
                >
                  {cat.isVisible ? (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
