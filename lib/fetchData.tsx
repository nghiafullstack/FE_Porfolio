import { API_BASE_URL } from './config';

const DEFAULT_TIMEOUT = 15_000;

export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export interface RequestConfig extends Omit<RequestInit, 'method' | 'body'> {
  /** Query string được nối vào URL, bỏ qua các giá trị null/undefined */
  params?: Record<string, string | number | boolean | null | undefined>;
  /** Quá thời gian này là huỷ request cho đỡ tốn tài nguyên */
  timeout?: number;
  /** Bỏ qua việc đính token vào header */
  skipAuth?: boolean;
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

function buildUrl(url: string, params?: RequestConfig['params']) {
  const base = API_BASE_URL.replace(/\/+$/, '');
  const path = url.startsWith('http') ? url : `${base}/${url.replace(/^\/+/, '')}`;

  if (!params) return path;

  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, String(value));
    }
  });

  const query = search.toString();
  if (!query) return path;
  return path.includes('?') ? `${path}&${query}` : `${path}?${query}`;
}

function getToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem('access_token');
}

async function parseBody(response: Response) {
  if (response.status === 204 || response.status === 205) return null;

  const raw = await response.text();
  if (!raw) return null;

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('json')) return raw;

  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function messageFrom(payload: unknown, fallback: string) {
  if (typeof payload === 'string' && payload.trim()) return payload;
  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const candidate = record.message ?? record.error ?? record.detail;
    if (typeof candidate === 'string' && candidate.trim()) return candidate;
  }
  return fallback;
}

async function request<T>(
  method: Method,
  url: string,
  body?: unknown,
  config: RequestConfig = {},
): Promise<T> {
  const { params, timeout = DEFAULT_TIMEOUT, skipAuth, headers, signal, ...rest } = config;

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const requestHeaders = new Headers(headers);

  // FormData tự sinh boundary riêng nên không được set Content-Type bằng tay
  if (!isFormData && body !== undefined && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  if (!requestHeaders.has('Accept')) {
    requestHeaders.set('Accept', 'application/json');
  }

  const token = skipAuth ? null : getToken();
  if (token) requestHeaders.set('Authorization', `Bearer ${token}`);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(buildUrl(url, params), {
      method,
      cache: 'no-store',
      ...rest,
      headers: requestHeaders,
      signal: controller.signal,
      body: isFormData ? (body as FormData) : body !== undefined ? JSON.stringify(body) : undefined,
    });

    const payload = await parseBody(response);

    if (!response.ok) {
      throw new ApiError(
        messageFrom(payload, `Yêu cầu thất bại (${response.status})`),
        response.status,
        payload,
      );
    }

    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Yêu cầu bị huỷ hoặc quá thời gian chờ', 408);
    }
    throw new ApiError('Không thể kết nối tới máy chủ', 0, error);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Client HTTP dựa trên fetch, thay thế cho axios.
 * Response JSON được bóc tách sẵn nên service dùng trực tiếp kiểu dữ liệu trả về.
 */
const fetchData = {
  get: <T,>(url: string, config?: RequestConfig) => request<T>('GET', url, undefined, config),
  post: <T,>(url: string, body?: unknown, config?: RequestConfig) =>
    request<T>('POST', url, body, config),
  put: <T,>(url: string, body?: unknown, config?: RequestConfig) =>
    request<T>('PUT', url, body, config),
  patch: <T,>(url: string, body?: unknown, config?: RequestConfig) =>
    request<T>('PATCH', url, body, config),
  delete: <T,>(url: string, config?: RequestConfig) => request<T>('DELETE', url, undefined, config),
};

export default fetchData;
