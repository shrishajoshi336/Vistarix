export interface PublicDocumentItem {
  id: string;
  title: string;
  description: string;
  file_url: string;
  file_size_bytes: number;
  created_at: string;
}

export interface PublicPostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: {
    url: string;
    alt: string;
  } | null;
  category: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
  reading_time_minutes: number;
}

export interface PublicPostDetail extends PublicPostSummary {
  content_html: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

function getBackendUrl(): string {
  return (process.env.BACKEND_URL || "http://127.0.0.1:8000")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api\/v1$/, "");
}

async function fetchBackendJson<T>(
  path: string,
  options?: { tags?: string[]; revalidate?: number | false; timeoutMs?: number }
): Promise<T | null> {
  try {
    const response = await fetch(`${getBackendUrl()}${path}`, {
      next: {
        tags: options?.tags,
        revalidate: options?.revalidate ?? 300,
      },
      signal: AbortSignal.timeout(options?.timeoutMs ?? 4000),
    });
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getPublicDocuments(): Promise<PublicDocumentItem[]> {
  const data = await fetchBackendJson<PaginatedResponse<PublicDocumentItem>>(
    "/api/v1/documents?page=1&limit=50",
    { tags: ["documents"], revalidate: 300 }
  );
  return data?.items ?? [];
}

export async function hasPublishedDocuments(timeoutMs?: number): Promise<boolean> {
  const data = await fetchBackendJson<PaginatedResponse<PublicDocumentItem>>(
    "/api/v1/documents?page=1&limit=1",
    { tags: ["documents"], revalidate: 300, timeoutMs }
  );
  return (data?.total ?? 0) > 0;
}

export async function getPublishedPosts(params?: {
  page?: number;
  limit?: number;
  category?: string;
}): Promise<PaginatedResponse<PublicPostSummary>> {
  const page = params?.page ?? 1;
  const limit = params?.limit ?? 9;
  const search = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (params?.category) {
    search.set("category", params.category);
  }
  const data = await fetchBackendJson<PaginatedResponse<PublicPostSummary>>(
    `/api/v1/posts?${search.toString()}`,
    { tags: ["posts"], revalidate: 300 }
  );
  return data ?? { items: [], total: 0, page, limit, pages: 0 };
}

export async function getPublishedPostBySlug(slug: string): Promise<PublicPostDetail | null> {
  return fetchBackendJson<PublicPostDetail>(`/api/v1/posts/${encodeURIComponent(slug)}`, {
    tags: ["posts", `post:${slug}`],
    revalidate: 300,
  });
}

export async function getPublishedPostSlugs(
  timeoutMs?: number
): Promise<Array<{ slug: string; updated_at: string; published_at: string | null }>> {
  const data = await fetchBackendJson<
    Array<{ slug: string; updated_at: string; published_at: string | null }>
  >("/api/v1/posts/slugs", { tags: ["posts"], revalidate: 300, timeoutMs });
  return data ?? [];
}
