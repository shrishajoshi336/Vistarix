"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import { adminApi } from "@/lib/admin-api";

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState({
    postsTotal: 0,
    publishedPosts: 0,
    documentsTotal: 0,
  });

  useEffect(() => {
    Promise.all([adminApi.listPosts(1), adminApi.listDocuments()])
      .then(([posts, docs]) => {
        setCounts({
          postsTotal: posts.total,
          publishedPosts: posts.items.filter((p) => p.status === "published").length,
          documentsTotal: docs.total,
        });
      })
      .catch(() => {
        // AdminShell handles unauthorized state
      });
  }, []);

  return (
    <AdminShell>
      <div className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <div>
            <p className="font-label text-xs uppercase text-ink-soft">Vistarix Ledger CMS</p>
            <h1 className="font-display mt-2 text-3xl font-medium text-ink">Overview</h1>
          </div>
          <Button href="/admin/posts/new" variant="primary">
            Write a new post
          </Button>
        </div>

        <div className="grid grid-cols-1 divide-y divide-rule border border-rule bg-ivory-raised md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-6">
            <p className="font-label text-xs uppercase text-ink-soft">Blog Posts</p>
            <p className="font-display mt-3 text-4xl font-medium text-ink">{counts.postsTotal}</p>
            <p className="mt-1 text-sm text-ink-soft">{counts.publishedPosts} published on site</p>
            <Link
              href="/admin/posts"
              className="mt-4 inline-block border-b border-brass text-sm font-medium text-ink"
            >
              Manage posts
            </Link>
          </div>

          <div className="p-6">
            <p className="font-label text-xs uppercase text-ink-soft">PDF Resources</p>
            <p className="font-display mt-3 text-4xl font-medium text-ink">
              {counts.documentsTotal}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Footer link shows automatically when &gt; 0
            </p>
            <Link
              href="/admin/documents"
              className="mt-4 inline-block border-b border-brass text-sm font-medium text-ink"
            >
              Manage PDFs
            </Link>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
