import type {
  PaginatedResponse,
  PublicDocumentItem,
  PublicPostDetail,
  PublicPostSummary,
} from "./api-server";

export interface AdminProfile {
  id: string;
  email: string;
}

export interface AdminEnquiryItem {
  id: string;
  name: string;
  company: string | null;
  phone: string;
  email: string;
  service: string;
  message: string;
  consent_at: string;
  status: "new" | "handled";
  email_sent: boolean;
  created_at: string;
}

export interface PostInputPayload {
  title: string;
  slug?: string;
  excerpt?: string;
  content_html: string;
  cover_image?: { url: string; alt: string } | null;
  clear_cover_image?: boolean;
  category: string;
  status?: "draft" | "published";
}

export interface ImageUploadResult {
  url: string;
  storage_key: string;
  size_bytes: number;
}

export class ApiClientError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function parseError(response: Response): Promise<ApiClientError> {
  try {
    const body = (await response.json()) as {
      error?: { code?: string; message?: string };
    };
    return new ApiClientError(
      response.status,
      body.error?.code ?? `HTTP_${response.status}`,
      body.error?.message ?? "Request failed."
    );
  } catch {
    return new ApiClientError(response.status, `HTTP_${response.status}`, "Request failed.");
  }
}

async function refreshAccessCookie(): Promise<boolean> {
  const res = await fetch("/api/v1/auth/refresh", {
    method: "POST",
    credentials: "same-origin",
    headers: { "X-CSRF-Protect": "1" },
  });
  return res.ok;
}

export async function adminFetch<T>(
  path: string,
  init: RequestInit = {},
  allowRefresh = true
): Promise<T> {
  const method = (init.method ?? "GET").toUpperCase();
  const isMutation = method !== "GET" && method !== "HEAD" && method !== "OPTIONS";
  const headers = new Headers(init.headers);

  if (isMutation) {
    headers.set("X-CSRF-Protect", "1");
  }
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...init,
    headers,
    credentials: "same-origin",
  });

  if (
    response.status === 401 &&
    allowRefresh &&
    !path.includes("/auth/login") &&
    !path.includes("/auth/refresh")
  ) {
    const refreshed = await refreshAccessCookie();
    if (refreshed) {
      return adminFetch<T>(path, init, false);
    }
  }

  if (!response.ok) {
    throw await parseError(response);
  }

  return (await response.json()) as T;
}

export const adminApi = {
  me: () => adminFetch<AdminProfile>("/api/v1/auth/me"),
  login: (email: string, password: string) =>
    adminFetch<AdminProfile>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () =>
    adminFetch<{ message: string }>("/api/v1/auth/logout", {
      method: "POST",
    }),

  listPosts: (page = 1, status?: string) => {
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (status) params.set("status", status);
    return adminFetch<PaginatedResponse<PublicPostSummary>>(
      `/api/v1/admin/posts?${params.toString()}`
    );
  },
  getPost: (id: string) => adminFetch<PublicPostDetail>(`/api/v1/admin/posts/${id}`),
  createPost: (payload: PostInputPayload) =>
    adminFetch<PublicPostDetail>("/api/v1/admin/posts", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updatePost: (id: string, payload: Partial<PostInputPayload>) =>
    adminFetch<PublicPostDetail>(`/api/v1/admin/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  publishPost: (id: string) =>
    adminFetch<PublicPostDetail>(`/api/v1/admin/posts/${id}/publish`, {
      method: "POST",
    }),
  unpublishPost: (id: string) =>
    adminFetch<PublicPostDetail>(`/api/v1/admin/posts/${id}/unpublish`, {
      method: "POST",
    }),
  deletePost: (id: string) =>
    adminFetch<{ message: string }>(`/api/v1/admin/posts/${id}`, {
      method: "DELETE",
    }),

  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return adminFetch<ImageUploadResult>("/api/v1/admin/uploads/image", {
      method: "POST",
      body: formData,
    });
  },

  listDocuments: () =>
    adminFetch<PaginatedResponse<PublicDocumentItem>>("/api/v1/admin/documents?page=1&limit=50"),
  uploadDocument: (title: string, description: string, file: File) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);
    return adminFetch<PublicDocumentItem>("/api/v1/admin/documents", {
      method: "POST",
      body: formData,
    });
  },
  replaceDocument: (
    id: string,
    payload: { title?: string; description?: string; file?: File | null }
  ) => {
    const formData = new FormData();
    if (payload.title !== undefined) formData.append("title", payload.title);
    if (payload.description !== undefined) formData.append("description", payload.description);
    if (payload.file) formData.append("file", payload.file);
    return adminFetch<PublicDocumentItem>(`/api/v1/admin/documents/${id}`, {
      method: "PUT",
      body: formData,
    });
  },
  deleteDocument: (id: string) =>
    adminFetch<{ message: string }>(`/api/v1/admin/documents/${id}`, {
      method: "DELETE",
    }),

  listEnquiries: (page = 1, status?: string) => {
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (status) params.set("status", status);
    return adminFetch<PaginatedResponse<AdminEnquiryItem>>(
      `/api/v1/admin/enquiries?${params.toString()}`
    );
  },
  updateEnquiryStatus: (id: string, status: "new" | "handled") =>
    adminFetch<AdminEnquiryItem>(`/api/v1/admin/enquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
