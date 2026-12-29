import { API_BASE_URL } from '@/common/constants';
import { clearToken, getToken } from '@/common/helpers/token';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  params?: Record<string, string>;
  /** Gửi kèm token admin. API công khai không bật cờ này. */
  auth?: boolean;
  timeout?: number;
  /** Bỏ qua cache phía server, dùng khi cần chắc chắn dữ liệu là mới nhất. */
  fresh?: boolean;
}

/** Trang công khai render trên server dùng lại dữ liệu trong khoảng này (giây). */
const SERVER_REVALIDATE = 60;

const STATUS_MESSAGES: Record<number, string> = {
  401: 'Phiên đăng nhập đã hết hạn, bạn đăng nhập lại nhé.',
  403: 'Tài khoản này không có quyền thực hiện.',
  413: 'File quá lớn, tối đa 10 MB.',
  429: 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.',
};

/** Ô bỏ trống gửi là null, đúng nghĩa "không có giá trị" ở backend, thay vì chuỗi rỗng. */
const toJson = (body: unknown) =>
  JSON.stringify(body, (_key, value: unknown) => (value === '' ? null : value));

async function readBody(response: Response): Promise<unknown> {
  const raw = await response.text();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function errorMessage(payload: unknown, status: number) {
  // Lỗi 500 thường kèm chi tiết kỹ thuật, không đưa ra màn hình
  if (status === 500) return 'Máy chủ gặp lỗi khi xử lý yêu cầu (500).';
  const message = (payload as { message?: unknown } | null)?.message;
  if (typeof message === 'string' && message.trim()) return message;
  return STATUS_MESSAGES[status] ?? `Máy chủ trả về lỗi ${status}.`;
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, params, auth = false, timeout = 15_000, fresh = false } = options;
  const isServer = typeof window === 'undefined';
  const isFormData = body instanceof FormData;

  const headers = new Headers({ Accept: 'application/json' });
  // FormData tự sinh boundary nên không được đặt Content-Type bằng tay
  if (body !== undefined && !isFormData) headers.set('Content-Type', 'application/json');
  const token = auth ? getToken() : null;
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const query = params ? `?${new URLSearchParams(params)}` : '';

  let response: Response;
  let payload: unknown;
  try {
    response = await fetch(`${API_BASE_URL}${url}${query}`, {
      method,
      headers,
      // Chỉ xác thực bằng header, không để trình duyệt tự gửi cookie
      credentials: 'omit',
      signal: AbortSignal.timeout(isServer ? 8_000 : timeout),
      body: isFormData ? body : body === undefined ? undefined : toJson(body),
      ...(isServer && !fresh
        ? { next: { revalidate: SERVER_REVALIDATE } }
        : { cache: 'no-store' as const }),
    });
    payload = await readBody(response);
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    throw new ApiError(
      timedOut ? 'Máy chủ phản hồi quá lâu.' : 'Không kết nối được tới máy chủ.',
      0
    );
  }

  if (!response.ok) {
    // Token hết hạn: xoá đi để AdminGuard đưa về trang đăng nhập.
    // So lại token để response cũ không xoá mất phiên vừa đăng nhập.
    if (response.status === 401 && token && token === getToken()) clearToken();
    throw new ApiError(errorMessage(payload, response.status), response.status);
  }
  return payload as T;
}
