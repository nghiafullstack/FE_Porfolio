const KEY = 'access_token';
export const TOKEN_EVENT = 'access-token-change';

export function getToken() {
  return typeof window === 'undefined' ? null : window.localStorage.getItem(KEY);
}

export function setToken(token: string) {
  window.localStorage.setItem(KEY, token);
  window.dispatchEvent(new Event(TOKEN_EVENT));
}

export function clearToken() {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(TOKEN_EVENT));
}
