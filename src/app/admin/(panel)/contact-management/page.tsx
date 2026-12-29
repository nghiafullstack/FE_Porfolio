import type { Metadata } from 'next';
import ContactInbox from '@/features/admin/contact-management/components/ContactInbox';

export const metadata: Metadata = { title: 'Lời nhắn' };

export default function Page() {
  return <ContactInbox />;
}
