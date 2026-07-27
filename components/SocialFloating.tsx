'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, Facebook, Linkedin, Mail, MessageCircle, Plus } from 'lucide-react';
import { SITE } from '@/lib/config';
import { cn } from '@/lib/utils';

const socials = [
  { name: 'Facebook', icon: Facebook, href: SITE.facebook, hover: 'hover:bg-[#1877F2]' },
  { name: 'Zalo', icon: MessageCircle, href: SITE.zalo, hover: 'hover:bg-[#0068FF]' },
  { name: 'LinkedIn', icon: Linkedin, href: SITE.linkedin, hover: 'hover:bg-[#0A66C2]' },
  { name: 'Email', icon: Mail, href: `mailto:${SITE.email}`, hover: 'hover:bg-[#EA4335]' },
];

export default function SocialFloating() {
  const [expanded, setExpanded] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-8 sm:right-8">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Lên đầu trang"
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-soft transition-all duration-300 hover:text-foreground',
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <div className="flex flex-col items-end gap-2">
        {socials.map((social, index) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            style={{ transitionDelay: `${expanded ? index * 40 : 0}ms` }}
            className={cn(
              'group flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-soft transition-all duration-300 hover:text-white sm:h-11 sm:w-11',
              social.hover,
              // Trên mobile các nút thu về sau nút chính cho đỡ che nội dung
              expanded
                ? 'translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none translate-y-3 scale-90 opacity-0 sm:pointer-events-auto sm:translate-y-0 sm:scale-100 sm:opacity-100',
            )}
          >
            <social.icon className="h-4 w-4" />
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-label={expanded ? 'Đóng liên kết mạng xã hội' : 'Mở liên kết mạng xã hội'}
        aria-expanded={expanded}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background shadow-lift transition-transform sm:hidden"
      >
        <Plus className={cn('h-5 w-5 transition-transform', expanded && 'rotate-45')} />
      </button>
    </div>
  );
}
