import { getSessionId } from './session';

export class ApiError extends Error {
  status: number;
  // Optional machine-readable error code from the response body (e.g.
  // 'B2B_PENDING_APPROVAL'). Undefined when the server didn't send one:
  // callers must not assume it's present.
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

interface ApiFetchOptions {
  method?: string;
  body?: unknown;
  tokenKey?: string;
}

export async function apiFetch<T>(
  path: string,
  opts?: ApiFetchOptions,
): Promise<T> {
  // FormData bodies (file uploads) must NOT be JSON-encoded and must not carry an
  // explicit Content-Type: the browser sets the multipart boundary itself.
  const isFormData =
    typeof FormData !== 'undefined' && opts?.body instanceof FormData;

  const headers: Record<string, string> = {
    'x-session-id': getSessionId(),
  };
  if (!isFormData) headers['Content-Type'] = 'application/json';

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(opts?.tokenKey ?? 'token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4010';
  const res = await fetch(`${base}${path}`, {
    method: opts?.method ?? 'GET',
    headers,
    // H6: send the HttpOnly auth cookie on cross-origin (same-site subdomain) requests
    credentials: 'include',
    body: isFormData
      ? (opts!.body as FormData)
      : opts?.body
        ? JSON.stringify(opts.body)
        : undefined,
  });

  // A proxy error (nginx 502/504) is an HTML page, not JSON: surface it as an ApiError
  // with the status instead of a SyntaxError from res.json().
  const json = await res.json().catch(() => null);

  if (!res.ok || json?.success === false) {
    throw new ApiError(json?.message ?? `Request failed (${res.status})`, res.status, json?.code);
  }

  return json?.data as T;
}
