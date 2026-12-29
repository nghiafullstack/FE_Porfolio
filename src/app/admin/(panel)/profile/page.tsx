import type { Metadata } from 'next';
import ProfileManager from '@/features/admin/profile/components/ProfileManager';

export const metadata: Metadata = { title: 'Ảnh chân dung' };

export default function Page() {
  return <ProfileManager />;
}
