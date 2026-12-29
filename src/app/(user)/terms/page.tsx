import type { Metadata } from 'next';
import { SITE } from '@/common/constants';
import LegalPage from '@/components/shared/LegalPage';

export const metadata: Metadata = {
  title: 'Điều khoản sử dụng',
  description: 'Điều khoản về bản quyền nội dung, mã nguồn và phạm vi sử dụng website.',
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Điều khoản sử dụng"
      description="Quy định về bản quyền nội dung và mã nguồn trên website này."
      updatedAt="27/07/2026"
      sections={[
        {
          title: 'Sở hữu trí tuệ',
          body: `Toàn bộ dự án, mã nguồn, hình ảnh và nội dung thiết kế hiển thị trên website thuộc bản quyền của ${SITE.name} hoặc đối tác liên quan. Vui lòng không sao chép hoặc phân phối lại khi chưa có sự đồng ý bằng văn bản.`,
        },
        {
          title: 'Sử dụng mã nguồn',
          body: 'Các đoạn mã ví dụ và thư viện mã nguồn mở được chia sẻ công khai tuân theo giấy phép MIT. Bạn được tự do sử dụng trong dự án cá nhân và thương mại, kèm theo việc giữ nguyên thông tin bản quyền.',
        },
        {
          title: 'Nội dung dự án',
          body: 'Một số dự án được thực hiện cho khách hàng nên chỉ hiển thị ở mức mô tả và ảnh minh hoạ. Mã nguồn của các dự án này không được công khai theo thoả thuận bảo mật.',
        },
        {
          title: 'Giới hạn trách nhiệm',
          body: 'Thông tin trên website được cung cấp nguyên trạng nhằm giới thiệu năng lực. Tôi không chịu trách nhiệm cho thiệt hại phát sinh từ việc áp dụng lại nội dung kỹ thuật vào hệ thống của bạn mà không kiểm thử.',
        },
        {
          title: 'Liên hệ',
          body: (
            <>
              Mọi thắc mắc về điều khoản, vui lòng gửi tới{' '}
              <a href={`mailto:${SITE.email}`} className="text-link">
                {SITE.email}
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}
