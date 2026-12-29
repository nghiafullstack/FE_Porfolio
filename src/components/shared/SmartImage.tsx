'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface SmartImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** Ảnh phủ kín khung cha (cha phải có position relative). Thiếu hoặc hỏng ảnh thì để nền trơn. */
export default function SmartImage({ src, alt, className, priority }: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-foreground/[.05] p-6 text-center font-display text-lg text-muted">
        {alt}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 1024px) 100vw, 1200px"
      onError={() => setFailedSrc(src)}
      className={cn('object-cover', className)}
    />
  );
}
