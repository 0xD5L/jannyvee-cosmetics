"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react";
import type { AdminSession } from "@jannyvee/shared";
import { Badge, cn, LoadingState } from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";
import { useAdminUiStore } from "@/store/ui-store";
import { MockModeBanner } from "./MockModeBanner";
import { ToastRegion } from "./ToastRegion";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/categories", label: "Categories", icon: FolderTree },
  { href: "/orders", label: "Orders", icon: ShoppingBag },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const sidebarOpen = useAdminUiStore((state) => state.sidebarOpen);
  const setSidebarOpen = useAdminUiStore((state) => state.setSidebarOpen);

  const [session, setSession] = useState<AdminSession | null>(null);
  const [checking, setChecking] = useState(true);
  const repos = getRepositories();

  useEffect(() => {
    const unsubscribe = repos.auth.onAuthStateChanged((nextSession) => {
      setSession(nextSession);
      setChecking(false);
      if (!nextSession) {
        router.replace("/login");
      }
    });
    return () => unsubscribe();
  }, [repos.auth, router]);

  const handleSignOut = async () => {
    await repos.auth.signOut();
    router.replace("/login");
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <LoadingState label="Checking dashboard session…" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <LoadingState label="Redirecting to login…" />
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center justify-between border-b border-[#DDD3C6] px-4">
        <Link href="/" className="text-sm font-bold tracking-tight text-[#1E1714]">
          Jannyvee{" "}
          <span className="font-normal text-[#5A4D46]">Admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5A4D46] hover:bg-[#F1EBE1] lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-[#1E1714] text-[#FAF7F2]"
                  : "text-[#3E342E] hover:bg-[#EAE3D8]"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#DDD3C6] p-3">
        <div className="rounded-md bg-[#FAF7F2] p-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-medium text-[#1E1714]">
              {session.email}
            </span>
            {session.isDemo ? <Badge tone="warning">Demo</Badge> : null}
          </div>
          {session.isDemo ? (
            <p className="mt-1 text-[11px] text-[#7A4900]">
              Demo screen only — not real security.
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-2 flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#5A4D46] hover:bg-[#FBEAEA] hover:text-[#842020] cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F4F0]">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#DDD3C6] bg-white lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile drawer */}
      {sidebarOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation menu"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="absolute inset-0 bg-[#1E1714]/45"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 bg-white shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#DDD3C6] bg-white px-4 lg:hidden">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDD3C6] text-[#1E1714] cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-sm font-bold text-[#1E1714]">
              Jannyvee Admin
            </span>
          </div>
          {session.isDemo ? <Badge tone="warning">Demo</Badge> : null}
        </header>

        <MockModeBanner mode={repos.mode} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>

      <ToastRegion />
    </div>
  );
}
