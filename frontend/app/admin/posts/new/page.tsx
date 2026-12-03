"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { PostEditor } from "@/components/admin/PostEditor";

export default function AdminNewPostPage() {
  return (
    <AdminShell>
      <PostEditor />
    </AdminShell>
  );
}
