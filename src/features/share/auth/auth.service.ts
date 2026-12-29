import { request } from '@/common/fetch';
import type { CurrentUser, LoginRequest, LoginResponse } from '@/common/interfaces';

export const authService = {
  login: (body: LoginRequest) => request<LoginResponse>('/auth/login', { method: 'POST', body }),
  me: () => request<CurrentUser>('/auth/me', { auth: true }),
};
