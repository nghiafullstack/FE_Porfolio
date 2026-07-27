import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: `Điều khoản sử dụng | ${SITE.name}`,
  description: 'Điều khoản về bản quyền nội dung, mã nguồn và phạm vi sử dụng website.',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Pháp lý"
      title="Điều khoản sử dụng"
      description="Sáng tạo có trách nhiệm và tôn trọng bản quyền sản phẩm số."
      updatedAt="27/07/2026"
      sections={[
        {
          title: 'Sở hữu trí tuệ',
          body: (
            <p>
              Toàn bộ dự án, mã nguồn, hình ảnh và nội dung thiết kế hiển thị trên website thuộc bản
              quyền của {SITE.name} hoặc đối tác liên quan. Vui lòng không sao chép hoặc phân phối
              lại khi chưa có sự đồng ý bằng văn bản.
            </p>
          ),
        },
        {
          title: 'Sử dụng mã nguồn',
          body: (
            <p>
              Các đoạn mã ví dụ và thư viện mã nguồn mở được chia sẻ công khai tuân theo giấy phép{' '}
              <strong className="font-medium text-foreground">MIT License</strong>. Bạn được tự do sử
              dụng trong dự án cá nhân và thương mại, kèm theo việc giữ nguyên thông tin bản quyền.
            </p>
          ),
        },
        {
          title: 'Nội dung dự án',
          body: (
            <p>
              Một số dự án được thực hiện cho khách hàng nên chỉ hiển thị ở mức mô tả và ảnh minh
              hoạ. Mã nguồn của các dự án này không được công khai theo thoả thuận bảo mật.
            </p>
          ),
        },
        {
          title: 'Giới hạn trách nhiệm',
          body: (
            <p>
              Thông tin trên website được cung cấp ở dạng &ldquo;nguyên trạng&rdquo; nhằm mục đích
              giới thiệu năng lực. Tôi không chịu trách nhiệm cho thiệt hại phát sinh từ việc áp dụng
              lại nội dung kỹ thuật vào hệ thống của bạn mà không kiểm thử.
            </p>
          ),
        },
        {
          title: 'Liên hệ',
          body: (
            <p>
              Mọi thắc mắc về điều khoản, vui lòng gửi tới{' '}
              <a href={`mailto:${SITE.email}`} className="font-medium text-primary hover:underline">
                {SITE.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
