'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { PATH, SITE } from '@/common/constants';
import ThemeToggle from '@/components/shared/ThemeToggle';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Dự án', href: PATH.PROJECTS },
  { label: 'Chứng chỉ', href: PATH.CERTIFICATES },
  { label: 'Liên hệ', href: PATH.CONTACT },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Lưu trang đang mở menu: chuyển trang là menu tự đóng
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpenAt(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Trang chủ mở đầu bằng nền tối nên header dùng chữ sáng cho tới khi cuộn
  const overHero = pathname === PATH.HOME && !scrolled && !open;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        overHero
          ? 'border-transparent text-white'
          : 'bg-background/95 text-foreground backdrop-blur-sm',
        !overHero && !scrolled && !open && 'border-transparent'
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Tới nội dung chính
      </a>
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href={PATH.HOME} className="font-display text-lg font-semibold tracking-tight">
          {SITE.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Điều hướng chính" className="hidden items-center md:flex">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3.5 py-2 text-[15px] transition-opacity',
                    active
                      ? 'font-medium underline decoration-primary decoration-2 underline-offset-8'
                      : 'opacity-75 hover:opacity-100'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpenAt(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className="flex h-10 w-10 items-center justify-center rounded-md md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Điều hướng di động"
          className="container h-[calc(100dvh-4rem)] pt-4 md:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenAt(null)}
              className="block border-b py-5 font-display text-3xl font-semibold"
            >
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${SITE.email}`} className="mt-8 inline-block text-link">
            {SITE.email}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
