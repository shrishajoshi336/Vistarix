"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import { ApiClientError, adminApi } from "@/lib/admin-api";
import type { PublicDocumentItem } from "@/lib/api-server";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function AdminDocumentsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [documents, setDocuments] = useState<PublicDocumentItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [replacingId, setReplacingId] = useState<string | null>(null);

  const loadDocuments = () => {
    adminApi
      .listDocuments()
      .then((res) => setDocuments(res.items))
      .catch(() => {});
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleUpload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFile) {
      setNotice({ type: "error", text: "Please select a PDF file (max 10 MB)." });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await adminApi.uploadDocument(title.trim(), description.trim(), selectedFile);
      setTitle("");
      setDescription("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setNotice({ type: "ok", text: "PDF resource uploaded and /resources revalidated." });
      loadDocuments();
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Upload failed.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleReplace = async (docId: string, file: File | undefined) => {
    if (!file) return;
    setReplacingId(docId);
    setNotice(null);
    try {
      await adminApi.replaceDocument(docId, { file });
      setNotice({ type: "ok", text: "Document PDF replaced." });
      loadDocuments();
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Could not replace PDF.",
      });
    } finally {
      setReplacingId(null);
    }
  };

  const handleDelete = async (docId: string) => {
    setBusy(true);
    try {
      await adminApi.deleteDocument(docId);
      setNotice({ type: "ok", text: "Document deleted." });
      loadDocuments();
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Could not delete document.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-10">
        <div className="border-b border-rule pb-5">
          <p className="font-label text-xs uppercase text-ink-soft">Downloadable PDFs</p>
          <h1 className="font-display mt-1 text-3xl font-medium text-ink">Resources</h1>
        </div>

        {notice ? (
          <div
            role={notice.type === "error" ? "alert" : "status"}
            className={`border p-4 text-sm ${
              notice.type === "error"
                ? "border-rule border-l-4 border-l-red-pen bg-ivory-raised font-medium"
                : "border-ink bg-ivory-raised"
            }`}
          >
            {notice.text}
          </div>
        ) : null}

        <form onSubmit={handleUpload} className="space-y-4 border border-rule bg-ivory-raised p-6">
          <h2 className="font-display text-xl font-medium text-ink">Upload new PDF</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="doc-title" className="block text-sm font-medium text-ink">
                Title *
              </label>
              <input
                id="doc-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1.5 block w-full rounded-[2px] border border-border-control bg-ivory px-3.5 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="doc-file" className="block text-sm font-medium text-ink">
                PDF file (max 10 MB) *
              </label>
              <input
                ref={fileInputRef}
                id="doc-file"
                type="file"
                accept="application/pdf,.pdf"
                required
                onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full text-sm text-ink"
              />
            </div>
          </div>
          <div>
            <label htmlFor="doc-desc" className="block text-sm font-medium text-ink">
              Short description
            </label>
            <textarea
              id="doc-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 block w-full rounded-[2px] border border-border-control bg-ivory px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <Button type="submit" variant="primary" disabled={busy}>
            {busy ? "Uploading…" : "Upload PDF"}
          </Button>
        </form>

        <ul className="divide-y divide-rule border-y border-rule bg-ivory-raised">
          {documents.length === 0 ? (
            <li className="p-6 text-sm text-ink-soft">No PDF documents uploaded yet.</li>
          ) : (
            documents.map((doc) => (
              <li
                key={doc.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-label text-xs uppercase text-ink-soft">
                    PDF · {formatBytes(doc.file_size_bytes)}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-medium text-ink">{doc.title}</h3>
                  {doc.description ? (
                    <p className="mt-1 text-sm text-ink-soft">{doc.description}</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-ink underline decoration-brass underline-offset-4"
                  >
                    Open PDF
                  </a>
                  <label className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] border border-border-control bg-ivory px-3 text-xs font-medium text-ink hover:border-ink">
                    <span>{replacingId === doc.id ? "Replacing…" : "Replace PDF"}</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      className="hidden"
                      onChange={(e) => handleReplace(doc.id, e.target.files?.[0])}
                    />
                  </label>
                  <Button
                    variant="secondary"
                    disabled={busy}
                    onClick={() => handleDelete(doc.id)}
                    className="min-h-[38px] px-3 py-1 text-xs"
                  >
                    Delete
                  </Button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </AdminShell>
  );
}
