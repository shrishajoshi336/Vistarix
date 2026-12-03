"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import { adminApi } from "@/lib/admin-api";
import type { PublicPostSummary } from "@/lib/api-server";

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<PublicPostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const reloadPosts = () => {
    adminApi
      .listPosts(1)
      .then((res) => {
        setPosts(res.items);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    adminApi
      .listPosts(1)
      .then((res) => {
        if (active) {
          setPosts(res.items);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const togglePublish = async (post: PublicPostSummary) => {
    setBusyId(post.id);
    try {
      if (post.status === "published") {
        await adminApi.unpublishPost(post.id);
      } else {
        await adminApi.publishPost(post.id);
      }
      reloadPosts();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <div>
            <p className="font-label text-xs uppercase text-ink-soft">Editorial Ledger</p>
            <h1 className="font-display mt-1 text-3xl font-medium text-ink">Blog Posts</h1>
          </div>
          <Button href="/admin/posts/new" variant="primary">
            New post
          </Button>
        </div>

        {loading ? (
          <p className="text-sm text-ink-soft">Loading posts…</p>
        ) : posts.length === 0 ? (
          <div className="border border-rule bg-ivory-raised p-8">
            <p className="text-base text-ink-soft">
              No posts created yet. Create a draft whenever you are ready to share an update.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-rule border-y border-rule bg-ivory-raised">
            {posts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="font-label flex items-center gap-3 text-xs uppercase text-ink-soft">
                    <span className="border border-rule bg-ivory px-2 py-0.5 text-ink">
                      {post.status}
                    </span>
                    <span>{post.category}</span>
                    <span>{post.reading_time_minutes} min read</span>
                  </div>
                  <h2 className="font-display mt-1.5 text-xl font-medium text-ink">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="hover:underline decoration-brass"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="font-mono mt-1 text-xs text-ink-soft">/blog/{post.slug}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    href={`/admin/posts/${post.id}`}
                    variant="secondary"
                    className="px-3 py-1.5 text-xs"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="secondary"
                    disabled={busyId === post.id}
                    onClick={() => togglePublish(post)}
                    className="px-3 py-1.5 text-xs"
                  >
                    {post.status === "published" ? "Unpublish" : "Publish"}
                  </Button>
                  {post.status === "published" ? (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="px-2 text-xs font-medium text-ink underline decoration-brass underline-offset-4"
                    >
                      View live
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
