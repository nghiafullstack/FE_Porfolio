import Link from 'next/link';
import { PATH, SITE } from '@/common/constants';

const SOCIALS = [
  { label: 'GitHub', href: SITE.github },
  { label: 'LinkedIn', href: SITE.linkedin },
  { label: 'Facebook', href: SITE.facebook },
  { label: 'Zalo', href: SITE.zalo },
];

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="container py-14 sm:py-20">
        <p className="max-w-xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
          Có dự án cần người làm trọn từ backend đến giao diện?
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="mt-4 inline-block break-all text-lg text-ice underline decoration-ice/40 underline-offset-4 hover:decoration-ice"
        >
          {SITE.email}
        </a>

        <div className="mt-14 flex flex-col gap-8 border-t border-white/15 pt-8 text-sm text-white/70 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}, {SITE.location}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {SOCIALS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link href={PATH.PRIVACY} className="hover:text-white">
                Bảo mật
              </Link>
            </li>
            <li>
              <Link href={PATH.TERMS} className="hover:text-white">
                Điều khoản
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
