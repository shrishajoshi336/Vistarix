"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { PostEditor } from "@/components/admin/PostEditor";
import { ApiClientError, adminApi } from "@/lib/admin-api";
import type { PublicPostDetail } from "@/lib/api-server";

export default function AdminEditPostPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const postId = params.id;
  const savedParam = searchParams.get("saved");
  const initialNotice =
    savedParam === "publish"
      ? "Post published and public cache refreshed."
      : savedParam === "draft"
        ? "Draft saved."
        : undefined;

  const [post, setPost] = useState<PublicPostDetail | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!postId) return;
    adminApi
      .getPost(postId)
      .then((data) => setPost(data))
      .catch((err) => {
        setError(err instanceof ApiClientError ? err.message : "Could not load post.");
      });
  }, [postId]);

  return (
    <AdminShell>
      {error ? (
        <div
          role="alert"
          className="border border-rule border-l-4 border-l-red-pen bg-ivory-raised p-5"
        >
          {error}
        </div>
      ) : post ? (
        <PostEditor existingPost={post} initialNotice={initialNotice} />
      ) : (
        <p className="text-sm text-ink-soft">Loading post…</p>
      )}
    </AdminShell>
  );
}
