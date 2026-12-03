"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { type AdminProfile, adminApi } from "@/lib/admin-api";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin" },
  { label: "Posts", href: "/admin/posts" },
  { label: "Documents", href: "/admin/documents" },
  { label: "Enquiries", href: "/admin/enquiries" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminApi
      .me()
      .then((profile) => {
        if (active) {
          setAdmin(profile);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          router.replace("/admin/login");
        }
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      await adminApi.logout();
    } finally {
      router.replace("/admin/login");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-5">
        <p className="font-label text-xs uppercase text-ink-soft">Checking admin session…</p>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-rule bg-ivory-raised">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Logo variant="wordmark" tone="light-surface" href="/admin" compact />
            <span className="font-label border border-rule bg-ivory px-2.5 py-1 text-[0.65rem] uppercase text-ink-soft">
              Admin
            </span>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-5">
            {ADMIN_NAV.map((item) => {
              const active =
                item.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-1.5 text-sm font-medium ${
                    active ? "border-b-2 border-brass text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-medium text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink"
            >
              Public site
            </Link>
            <Button onClick={handleLogout} variant="secondary" className="px-3 py-1.5 text-xs">
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
