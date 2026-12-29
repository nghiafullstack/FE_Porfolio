import { redirect } from 'next/navigation';
import { PATH } from '@/common/constants';

export default function AdminPage() {
  redirect(PATH.ADMIN_DASHBOARD);
}
