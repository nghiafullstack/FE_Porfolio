'use client';

import { useSyncExternalStore } from 'react';
import { getToken, TOKEN_EVENT } from '@/common/helpers/token';

function subscribe(onChange: () => void) {
  window.addEventListener(TOKEN_EVENT, onChange);
  // Đăng xuất ở tab khác thì tab này cũng thoát theo
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(TOKEN_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** undefined: đang render trên server, chưa biết có token hay không. */
export function useToken() {
  return useSyncExternalStore<string | null | undefined>(subscribe, getToken, () => undefined);
}
