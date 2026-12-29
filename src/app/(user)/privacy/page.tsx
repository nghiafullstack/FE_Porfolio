import type { Metadata } from 'next';
import { SITE } from '@/common/constants';
import LegalPage from '@/components/shared/LegalPage';

export const metadata: Metadata = {
  title: 'Chính sách bảo mật',
  description: 'Cách thông tin cá nhân bạn gửi qua website được thu thập, sử dụng và bảo vệ.',
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Chính sách bảo mật"
      description="Website này thu thập gì, dùng vào việc gì và bạn có quyền gì với dữ liệu của mình."
      updatedAt="29/12/2026"
      sections={[
        {
          title: 'Dữ liệu được thu thập',
          body: 'Tôi chỉ thu thập những thông tin bạn chủ động gửi qua biểu mẫu liên hệ: họ tên, email, số điện thoại (nếu có) và nội dung lời nhắn. Lời nhắn được lưu trong cơ sở dữ liệu của website. Bạn không cần tài khoản và website không xử lý thanh toán.',
        },
        {
          title: 'Mục đích sử dụng',
          body: 'Dữ liệu chỉ được dùng để trả lời và trao đổi về dự án của bạn. Tôi không dùng thông tin này để quảng cáo hay gửi thư hàng loạt.',
        },
        {
          title: 'Chia sẻ với bên thứ ba',
          body: 'Thông tin của bạn không được bán hay cung cấp cho bên thứ ba vì mục đích thương mại.',
        },
        {
          title: 'Công cụ phân tích',
          body: 'Website dùng Google Analytics để thống kê lượt truy cập: số phiên, trang được xem, nguồn truy cập. Bạn có thể chặn bằng cách tắt cookie phân tích trong trình duyệt.',
        },
        {
          title: 'Quyền của bạn',
          body: (
            <>
              Bạn có thể yêu cầu xem lại hoặc xoá thông tin đã gửi bằng cách viết tới{' '}
              <a href={`mailto:${SITE.email}`} className="text-link">
                {SITE.email}
              </a>
              . Yêu cầu được xử lý trong vòng 7 ngày làm việc.
            </>
          ),
        },
      ]}
    />
  );
}
