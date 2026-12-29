'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  ExternalLink,
  FolderKanban,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  UserRound,
  X,
} from 'lucide-react';
import { PATH } from '@/common/constants';
import ThemeToggle from '@/components/shared/ThemeToggle';
import { useLogout, useMe } from '@/features/share/auth/use-auth';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Tổng quan', href: PATH.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { label: 'Dự án', href: PATH.ADMIN_PROJECTS, icon: FolderKanban },
  { label: 'Chứng chỉ', href: PATH.ADMIN_CERTIFICATES, icon: Award },
  { label: 'Công nghệ', href: PATH.ADMIN_TECH_STACKS, icon: Layers },
  { label: 'Lời nhắn', href: PATH.ADMIN_CONTACTS, icon: Inbox },
  { label: 'Ảnh chân dung', href: PATH.ADMIN_PROFILE, icon: UserRound },
  { label: 'SEO', href: PATH.ADMIN_SEO, icon: Search },
];

const itemClass =
  'flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm transition-colors [&_svg]:h-[18px] [&_svg]:w-[18px]';

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: user } = useMe();
  const logout = useLogout();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_1fr]">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-surface px-4 lg:hidden">
        <span className="font-display text-lg font-semibold">Quản trị</span>
        <div className="flex">
          <ThemeToggle className="text-muted" />
          <button
            type="button"
            onClick={() => setOpenAt(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="admin-nav"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className="flex h-10 w-10 items-center justify-center rounded-md"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <aside
        id="admin-nav"
        className={cn(
          'flex-col border-r bg-surface p-3 lg:sticky lg:top-0 lg:flex lg:h-dvh',
          open ? 'fixed inset-x-0 bottom-0 top-14 z-20 flex overflow-y-auto' : 'hidden'
        )}
      >
        <div className="hidden items-center justify-between pb-4 pl-3 pt-1 lg:flex">
          <span className="font-display text-lg font-semibold">Quản trị</span>
          <ThemeToggle className="text-muted" />
        </div>
        <nav aria-label="Quản trị" className="space-y-0.5">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  itemClass,
                  active
                    ? 'bg-foreground font-medium text-background'
                    : 'text-muted hover:bg-foreground/[.06] hover:text-foreground'
                )}
              >
                <item.icon aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-0.5 border-t pt-3">
          <p className="truncate px-3 pb-2 text-sm text-muted">{user?.username}</p>
          <a
            href={PATH.HOME}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(itemClass, 'text-muted hover:bg-foreground/[.06] hover:text-foreground')}
          >
            <ExternalLink aria-hidden />
            Xem trang khách
          </a>
          <button
            type="button"
            onClick={logout}
            className={cn(itemClass, 'text-muted hover:bg-foreground/[.06] hover:text-foreground')}
          >
            <LogOut aria-hidden />
            Đăng xuất
          </button>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
