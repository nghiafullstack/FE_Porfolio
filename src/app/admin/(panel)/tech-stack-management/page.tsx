import type { Metadata } from 'next';
import TechStackManager from '@/features/admin/tech-stack-management/components/TechStackManager';

export const metadata: Metadata = { title: 'Công nghệ' };

export default function Page() {
  return <TechStackManager />;
}
