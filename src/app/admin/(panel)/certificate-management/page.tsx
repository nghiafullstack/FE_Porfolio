import type { Metadata } from 'next';
import CertificateManager from '@/features/admin/certificate-management/components/CertificateManager';

export const metadata: Metadata = { title: 'Chứng chỉ' };

export default function Page() {
  return <CertificateManager />;
}
