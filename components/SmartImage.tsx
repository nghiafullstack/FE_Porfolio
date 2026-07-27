'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type SmartImageProps = Omit<ImageProps, 'src' | 'onError' | 'onLoad'> & {
  src?: string | null;
  /** Tỉ lệ khung khi dùng chế độ fill, ví dụ "aspect-video" */
  wrapperClassName?: string;
};

/**
 * Ảnh từ CMS có thể thiếu hoặc chết link, component này lo phần khung,
 * hiệu ứng mờ khi tải xong và trạng thái thay thế khi ảnh lỗi.
 */
export default function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  fill = true,
  sizes = '(max-width: 768px) 100vw, 33vw',
  ...props
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  if (!src || status === 'error') {
    return (
      <div
        className={cn(
          'flex h-full w-full items-center justify-center bg-muted text-muted-foreground',
          wrapperClassName,
        )}
      >
        <ImageOff className="h-6 w-6 opacity-40" aria-hidden />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {status === 'loading' ? (
        <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden />
      ) : null}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        sizes={sizes}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
        className={cn(
          'transition-opacity duration-500',
          status === 'ready' ? 'opacity-100' : 'opacity-0',
          className,
        )}
        {...props}
      />
    </>
  );
}
