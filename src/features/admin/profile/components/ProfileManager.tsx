'use client';

import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ErrorState } from '@/components/shared/StateMessage';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import ImageUpload from '@/features/admin/shared/ImageUpload';
import { profileQueries } from '@/features/share/profile/profile.queries';
import { useSaveProfile } from '@/features/share/profile/use-save-profile';

export default function ProfileManager() {
  const { data: profile, isPending, error, refetch } = useQuery(profileQueries.detail());
  const save = useSaveProfile();

  const change = (url: string) =>
    save.mutate(
      { portraitUrl: url || null },
      {
        onSuccess: () =>
          toast.success(url ? 'Đã đổi ảnh chân dung' : 'Đã gỡ ảnh chân dung', {
            description: 'Trang chủ cập nhật sau khoảng 1 phút.',
          }),
        onError: (err) => toast.error(err.message),
      }
    );

  return (
    <>
      <AdminHeading
        title="Ảnh chân dung"
        description="Hiện ở mục Về tôi trên trang chủ. Khi không có ảnh, mục này chỉ hiện thông tin cá nhân."
      />
      {isPending ? (
        <Skeleton className="aspect-[4/5] max-w-xs" />
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : (
        <div className="max-w-xs">
          <ImageUpload
            id="portrait"
            folder="profile"
            className="aspect-[4/5]"
            value={profile.portraitUrl}
            onChange={change}
            disabled={save.isPending}
          />
          <p className="mt-4 text-sm text-muted">
            Khung hiển thị theo tỉ lệ 4:5, nên chọn ảnh dọc. Ảnh được lưu ngay sau khi tải lên.
          </p>
        </div>
      )}
    </>
  );
}
