import { request } from '@/common/fetch';
import type { ContactMessage, ContactRequest } from '@/common/interfaces';

export const contactService = {
  send: (body: ContactRequest) => request<unknown>('/contacts', { method: 'POST', body }),
  getAll: () => request<ContactMessage[]>('/contacts', { auth: true }),
};
