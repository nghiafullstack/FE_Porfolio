import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { SITE } from '@/lib/config';

const navGroups = [
  {
    title: 'Khám phá',
    links: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dự án', href: '/projects' },
      { label: 'Chứng chỉ', href: '/certificates' },
      { label: 'Liên hệ', href: '/contact' },
    ],
  },
  {
    title: 'Pháp lý',
    links: [
      { label: 'Chính sách bảo mật', href: '/privacy' },
      { label: 'Điều khoản sử dụng', href: '/terms' },
    ],
  },
];

const socials = [
  { label: 'GitHub', href: SITE.github, icon: Github },
  { label: 'LinkedIn', href: SITE.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: Mail },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-background">
                N
              </span>
              <span className="text-sm font-semibold tracking-tight">{SITE.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Fullstack Developer tại Hà Nội. Tôi xây dựng sản phẩm web chỉn chu từ kiến trúc backend
              đến từng chi tiết giao diện.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {navGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {group.title}
              </p>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {currentYear} {SITE.name}. Mọi quyền được bảo lưu.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {SITE.location}
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              {SITE.email}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
