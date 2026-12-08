"use client";

import ImageExtension from "@tiptap/extension-image";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Eye, EyeOff, ImagePlus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Prose } from "@/components/ui/Prose";
import { ApiClientError, adminApi } from "@/lib/admin-api";
import type { PublicPostDetail } from "@/lib/api-server";

interface PostEditorProps {
  existingPost?: PublicPostDetail;
  initialNotice?: string;
}

function toSlugPreview(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

const CATEGORY_SUGGESTIONS = [
  "Accounting",
  "GST",
  "TDS",
  "Income Tax",
  "Payroll",
  "MIS",
  "Registrations",
];

export function PostEditor({ existingPost, initialNotice }: PostEditorProps) {
  const router = useRouter();
  const coverInputRef = useRef<HTMLInputElement>(null);
  const inlineImgInputRef = useRef<HTMLInputElement>(null);

  const [postId, setPostId] = useState<string | null>(existingPost?.id ?? null);
  const [status, setStatus] = useState<"draft" | "published">(existingPost?.status ?? "draft");
  const [title, setTitle] = useState(existingPost?.title ?? "");
  const [slug, setSlug] = useState(existingPost?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(existingPost));
  const [excerpt, setExcerpt] = useState(existingPost?.excerpt ?? "");
  const [category, setCategory] = useState(existingPost?.category ?? "Accounting");
  const [coverUrl, setCoverUrl] = useState(existingPost?.cover_image?.url ?? "");
  const [coverAlt, setCoverAlt] = useState(existingPost?.cover_image?.alt ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "error"; text: string } | null>(
    initialNotice ? { type: "ok", text: initialNotice } : null
  );
  const [inlineAltPrompt, setInlineAltPrompt] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        underline: false,
        link: {
          openOnClick: false,
          HTMLAttributes: { rel: "noopener noreferrer" },
        },
      }),
      ImageExtension.configure({ inline: false }),
    ],
    content: existingPost?.content_html ?? "<p></p>",
    editorProps: {
      attributes: {
        class:
          "min-h-[320px] px-4 py-4 focus:outline-none text-[1.03rem] leading-[1.7] text-ink [&_h2]:font-display [&_h2]:text-2xl [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:font-display [&_h3]:text-xl [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-2 [&_blockquote]:border-brass [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:underline",
      },
    },
  });

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(toSlugPreview(val));
    }
  };

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return;
    setNotice(null);
    setBusy(true);
    try {
      const res = await adminApi.uploadImage(file);
      setCoverUrl(res.url);
      setNotice({ type: "ok", text: "Cover image uploaded. Please confirm descriptive alt text." });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Failed to upload cover image.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleInlineImageUpload = async (file: File | undefined) => {
    if (!file || !editor) return;
    const alt = inlineAltPrompt.trim();
    if (!alt) {
      setNotice({
        type: "error",
        text: "Please enter descriptive alt text for the inline image before uploading.",
      });
      return;
    }
    setNotice(null);
    setBusy(true);
    try {
      const res = await adminApi.uploadImage(file);
      editor.chain().focus().setImage({ src: res.url, alt }).run();
      setInlineAltPrompt("");
      setNotice({ type: "ok", text: "Inline image inserted into article body." });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Failed to upload inline image.",
      });
    } finally {
      setBusy(false);
    }
  };

  const validateBeforeSave = (): string | null => {
    if (title.trim().length < 3) {
      return "Title must be at least 3 characters.";
    }
    if (coverUrl && coverAlt.trim().length < 2) {
      return "Cover image alt text is required whenever a cover image is attached.";
    }
    const html = editor?.getHTML() ?? "";
    const plain = html.replace(/<[^>]+>/g, "").trim();
    if (!plain) {
      return "Article body cannot be empty.";
    }
    return null;
  };

  const persistPost = async (nextAction: "draft" | "publish" | "unpublish") => {
    const validationErr = validateBeforeSave();
    if (validationErr) {
      setNotice({ type: "error", text: validationErr });
      return;
    }

    setBusy(true);
    setNotice(null);
    const contentHtml = editor?.getHTML() ?? "<p></p>";

    try {
      let saved: PublicPostDetail;
      if (!postId) {
        saved = await adminApi.createPost({
          title: title.trim(),
          slug: slug.trim() || undefined,
          excerpt: excerpt.trim() || undefined,
          content_html: contentHtml,
          category: category.trim() || "General",
          cover_image: coverUrl ? { url: coverUrl, alt: coverAlt.trim() } : null,
          status: nextAction === "publish" ? "published" : "draft",
        });
        setPostId(saved.id);
        setStatus(saved.status);
        setSlug(saved.slug);
        setExcerpt(saved.excerpt);
        router.replace(`/admin/posts/${saved.id}?saved=${nextAction}`);
      } else {
        saved = await adminApi.updatePost(postId, {
          title: title.trim(),
          slug: slug.trim() || undefined,
          excerpt: excerpt.trim() || undefined,
          content_html: contentHtml,
          category: category.trim() || "General",
          cover_image: coverUrl ? { url: coverUrl, alt: coverAlt.trim() } : null,
          clear_cover_image: !coverUrl,
        });
        if (nextAction === "publish" && saved.status !== "published") {
          saved = await adminApi.publishPost(postId);
        } else if (nextAction === "unpublish" && saved.status === "published") {
          saved = await adminApi.unpublishPost(postId);
        }
        setStatus(saved.status);
        setSlug(saved.slug);
        setExcerpt(saved.excerpt);
      }

      const verb =
        nextAction === "publish"
          ? "Post published and public cache refreshed."
          : nextAction === "unpublish"
            ? "Post unpublished back to draft."
            : "Draft saved.";
      setNotice({ type: "ok", text: verb });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Could not save post.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!postId) return;
    setBusy(true);
    try {
      await adminApi.deletePost(postId);
      router.replace("/admin/posts");
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof ApiClientError ? err.message : "Failed to delete post.",
      });
      setBusy(false);
    }
  };

  const toggleLink = () => {
    if (!editor) return;
    const prevUrl = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Enter link URL (https:// or mailto:)", prevUrl ?? "https://");
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const inputClass =
    "mt-1.5 block w-full rounded-[2px] border border-border-control bg-ivory px-3.5 py-2 text-sm text-ink focus:border-ink";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
        <div>
          <p className="font-label text-xs uppercase text-ink-soft">
            {postId ? `Editing Post · ${status}` : "New Blog Post"}
          </p>
          <h1 className="font-display mt-1 text-3xl font-medium text-ink">
            {title.trim() || "Untitled Article"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" onClick={() => setPreviewOpen((v) => !v)} className="text-xs">
            {previewOpen ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Close preview</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview</span>
              </>
            )}
          </Button>
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => persistPost("draft")}
            className="text-xs"
          >
            Save draft
          </Button>
          {status === "published" ? (
            <>
              <Button
                variant="secondary"
                disabled={busy}
                onClick={() => persistPost("unpublish")}
                className="text-xs"
              >
                Unpublish
              </Button>
              <Button
                variant="primary"
                disabled={busy}
                onClick={() => persistPost("publish")}
                className="text-xs"
              >
                Update published
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              disabled={busy}
              onClick={() => persistPost("publish")}
              className="text-xs"
            >
              Publish
            </Button>
          )}
        </div>
      </div>

      {notice ? (
        <div
          role={notice.type === "error" ? "alert" : "status"}
          className={`border p-4 text-sm ${
            notice.type === "error"
              ? "border-rule border-l-4 border-l-red-pen bg-ivory-raised font-medium text-ink"
              : "border-ink bg-ivory-raised text-ink"
          }`}
        >
          {notice.text}
        </div>
      ) : null}

      {previewOpen ? (
        <section aria-label="Article preview" className="border border-rule bg-ivory-raised p-8">
          <p className="font-label text-xs uppercase text-ink-soft">Preview · {category}</p>
          <h2 className="font-display mt-2 text-3xl font-medium text-ink">
            {title || "Untitled Article"}
          </h2>
          {coverUrl ? (
            <div className="my-6 max-w-[680px] overflow-hidden border border-rule">
              <Image
                src={coverUrl}
                alt={coverAlt || "Cover image preview"}
                width={1000}
                height={667}
                unoptimized
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          ) : null}
          <div className="mt-6">
            <Prose html={editor?.getHTML() ?? ""} />
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="border border-rule bg-ivory-raised p-5">
              <label htmlFor="post-title" className="block text-sm font-medium text-ink">
                Title <span aria-hidden="true">*</span>
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Monthly GST Invoice Checklist for Small Businesses"
                className={inputClass}
              />

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="post-slug" className="block text-sm font-medium text-ink">
                    URL Slug
                  </label>
                  <input
                    id="post-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugEdited(true);
                      setSlug(e.target.value);
                    }}
                    placeholder="auto-generated-from-title"
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>
                <div>
                  <label htmlFor="post-category" className="block text-sm font-medium text-ink">
                    Category
                  </label>
                  <input
                    id="post-category"
                    type="text"
                    list="vcs-categories"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                  />
                  <datalist id="vcs-categories">
                    {CATEGORY_SUGGESTIONS.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="post-excerpt" className="block text-sm font-medium text-ink">
                  Excerpt <span className="text-xs font-normal text-ink-soft">(auto if blank)</span>
                </label>
                <textarea
                  id="post-excerpt"
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Tiptap Editor */}
            <div className="border border-rule bg-ivory-raised">
              <div
                role="toolbar"
                aria-label="Article formatting controls"
                className="flex flex-wrap items-center gap-1.5 border-b border-rule bg-ivory-deep p-2.5"
              >
                {[
                  {
                    label: "H2",
                    active: editor?.isActive("heading", { level: 2 }),
                    onClick: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
                  },
                  {
                    label: "H3",
                    active: editor?.isActive("heading", { level: 3 }),
                    onClick: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
                  },
                  {
                    label: "Bold",
                    active: editor?.isActive("bold"),
                    onClick: () => editor?.chain().focus().toggleBold().run(),
                  },
                  {
                    label: "Italic",
                    active: editor?.isActive("italic"),
                    onClick: () => editor?.chain().focus().toggleItalic().run(),
                  },
                  {
                    label: "Bullet List",
                    active: editor?.isActive("bulletList"),
                    onClick: () => editor?.chain().focus().toggleBulletList().run(),
                  },
                  {
                    label: "Numbered List",
                    active: editor?.isActive("orderedList"),
                    onClick: () => editor?.chain().focus().toggleOrderedList().run(),
                  },
                  {
                    label: "Quote",
                    active: editor?.isActive("blockquote"),
                    onClick: () => editor?.chain().focus().toggleBlockquote().run(),
                  },
                  {
                    label: "Link",
                    active: editor?.isActive("link"),
                    onClick: toggleLink,
                  },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.onClick}
                    className={`min-h-[34px] rounded-[2px] border px-2.5 text-xs font-medium cursor-pointer ${
                      btn.active
                        ? "border-ink bg-ink text-ivory"
                        : "border-border-control bg-ivory-raised text-ink hover:border-ink"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <EditorContent editor={editor} />

              <div className="flex flex-wrap items-center gap-3 border-t border-rule bg-ivory-deep/60 p-3">
                <input
                  type="text"
                  value={inlineAltPrompt}
                  onChange={(e) => setInlineAltPrompt(e.target.value)}
                  placeholder="Alt text for inline image (required)"
                  aria-label="Alt text for inline image"
                  className="min-w-[220px] flex-1 rounded-[2px] border border-border-control bg-ivory px-3 py-1.5 text-xs text-ink"
                />
                <input
                  ref={inlineImgInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => handleInlineImageUpload(e.target.files?.[0])}
                />
                <Button
                  variant="secondary"
                  disabled={busy}
                  onClick={() => inlineImgInputRef.current?.click()}
                  className="min-h-[36px] px-3 py-1.5 text-xs"
                >
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Insert image</span>
                </Button>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-rule bg-ivory-raised p-5">
              <p className="font-label text-xs uppercase text-ink-soft">Cover Image</p>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handleCoverUpload(e.target.files?.[0])}
              />
              {coverUrl ? (
                <div className="mt-3 space-y-3">
                  <div className="overflow-hidden border border-rule">
                    <Image
                      src={coverUrl}
                      alt={coverAlt || "Cover preview"}
                      width={640}
                      height={426}
                      unoptimized
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setCoverUrl("");
                      setCoverAlt("");
                    }}
                    className="w-full justify-center text-xs"
                  >
                    Remove cover image
                  </Button>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  disabled={busy}
                  onClick={() => coverInputRef.current?.click()}
                  className="mt-3 w-full justify-center text-xs"
                >
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Upload cover image (JPEG/PNG/WebP)</span>
                </Button>
              )}

              <div className="mt-4">
                <label htmlFor="cover-alt" className="block text-sm font-medium text-ink">
                  Cover image alt text {coverUrl ? <span aria-hidden="true">*</span> : null}
                </label>
                <input
                  id="cover-alt"
                  type="text"
                  value={coverAlt}
                  onChange={(e) => setCoverAlt(e.target.value)}
                  placeholder="Describe the photograph for screen readers"
                  className={inputClass}
                />
              </div>
            </div>

            {postId ? (
              <div className="border border-rule bg-ivory-raised p-5">
                <p className="font-label text-xs uppercase text-ink-soft">Danger Zone</p>
                {confirmDelete ? (
                  <div className="mt-3 space-y-3">
                    <p className="text-xs text-ink">
                      Permanently delete “{title || "this post"}”? This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        disabled={busy}
                        onClick={handleDelete}
                        className="text-xs"
                      >
                        Confirm delete
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => setConfirmDelete(false)}
                        className="text-xs"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    onClick={() => setConfirmDelete(true)}
                    className="mt-3 w-full justify-center text-xs"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete post</span>
                  </Button>
                )}
              </div>
            ) : null}
          </aside>
        </div>
      )}
    </div>
  );
}
