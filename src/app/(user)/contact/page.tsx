import { PATH, SITE } from '@/common/constants';
import PageHeading from '@/components/shared/PageHeading';
import { buildMetadata } from '@/features/share/seo/build-metadata';
import ContactForm from './components/ContactForm';

export const revalidate = 60;

export const generateMetadata = () =>
  buildMetadata(PATH.CONTACT, {
    title: `Liên hệ | ${SITE.name}`,
    description: `Trao đổi dự án website, hệ thống quản trị hoặc hợp tác với ${SITE.name}.`,
  });

const CHANNELS = [
  { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { label: 'Điện thoại', value: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { label: 'Zalo', value: SITE.phone, href: SITE.zalo },
];

export default function ContactPage() {
  return (
    <>
      <PageHeading title="Kể tôi nghe về dự án của bạn">
        Website mới, hệ thống cần nâng cấp hay chỉ một câu hỏi kỹ thuật đều được. Tôi thường trả lời
        trong vòng 24 giờ.
      </PageHeading>
      <div className="container grid gap-14 pb-24 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <ContactForm />
        <dl className="space-y-6 lg:order-last">
          {CHANNELS.map((channel) => (
            <div key={channel.label} className="border-t pt-3">
              <dt className="text-sm text-muted">{channel.label}</dt>
              <dd className="mt-1 break-words">
                <a href={channel.href} className="font-medium hover:text-primary">
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
          <div className="border-t pt-3">
            <dt className="text-sm text-muted">Khu vực</dt>
            <dd className="mt-1 font-medium">{SITE.location}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
