import type { Metadata } from 'next';
import LoginForm from '@/features/admin/auth/components/LoginForm';

export const metadata: Metadata = { title: 'Đăng nhập' };

export default function Page() {
  return <LoginForm />;
}
