import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: `Chính sách bảo mật | ${SITE.name}`,
  description:
    'Cách thông tin cá nhân bạn gửi qua website được thu thập, sử dụng và bảo vệ.',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Pháp lý"
      title="Chính sách bảo mật"
      description="Sự riêng tư của bạn là ưu tiên hàng đầu trong mọi giải pháp công nghệ tôi xây dựng."
      updatedAt="27/07/2026"
      sections={[
        {
          title: 'Dữ liệu được thu thập',
          body: (
            <p>
              Tôi chỉ thu thập những thông tin bạn chủ động cung cấp qua biểu mẫu liên hệ: họ tên,
              email, số điện thoại và nội dung mô tả dự án. Website không yêu cầu tài khoản và không
              lưu trữ dữ liệu thanh toán.
            </p>
          ),
        },
        {
          title: 'Mục đích sử dụng',
          body: (
            <p>
              Dữ liệu chỉ được dùng để phản hồi yêu cầu công việc và trao đổi về dự án của bạn. Tôi
              không dùng thông tin này cho mục đích quảng cáo hay gửi thư hàng loạt.
            </p>
          ),
        },
        {
          title: 'Chia sẻ với bên thứ ba',
          body: (
            <p>
              Thông tin của bạn <strong className="font-medium text-foreground">không</strong> được
              bán, chia sẻ hay cung cấp cho bất kỳ bên thứ ba nào vì mục đích thương mại.
            </p>
          ),
        },
        {
          title: 'Công cụ phân tích',
          body: (
            <p>
              Website sử dụng Google Analytics để thống kê lượt truy cập ẩn danh (số phiên, trang
              được xem, nguồn truy cập). Dữ liệu này không định danh cá nhân. Bạn có thể chặn bằng
              cách tắt cookie phân tích trong trình duyệt.
            </p>
          ),
        },
        {
          title: 'Quyền của bạn',
          body: (
            <p>
              Bạn có thể yêu cầu xem lại hoặc xoá toàn bộ thông tin đã gửi bằng cách liên hệ{' '}
              <a href={`mailto:${SITE.email}`} className="font-medium text-primary hover:underline">
                {SITE.email}
              </a>
              . Yêu cầu sẽ được xử lý trong vòng 7 ngày làm việc.
            </p>
          ),
        },
      ]}
    />
  );
}
