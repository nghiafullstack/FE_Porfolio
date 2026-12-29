import type { ReactNode } from 'react';
import AdminGuard from '@/features/admin/auth/components/AdminGuard';
import AdminShell from '@/features/admin/layout/components/AdminShell';

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
