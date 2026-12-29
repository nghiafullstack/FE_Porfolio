'use client';

import { useRef } from 'react';
import { ImagePlus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { MAX_UPLOAD_MB, useUploadMedia } from '@/features/share/media/use-upload-media';
import { cn } from '@/lib/utils';

/** Các định dạng ảnh backend nhận. Không có SVG vì file này chứa được mã độc. */
export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp,image/gif,image/bmp';

interface ImageUploadProps {
  id: string;
  value: string | null;
  onChange: (url: string) => void;
  folder: string;
  /** Tỉ lệ và độ rộng khung xem trước */
  className?: string;
  contain?: boolean;
  disabled?: boolean;
}

export default function ImageUpload({
  id,
  value,
  onChange,
  folder,
  className = 'aspect-video',
  contain,
  disabled,
}: ImageUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const upload = useUploadMedia(folder);
  const busy = upload.isPending || disabled;

  const pick = (file?: File) => {
    if (!file) return;
    upload.mutate(file, {
      onSuccess: (media) => onChange(media.url),
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div>
      <input
        ref={input}
        id={id}
        type="file"
        accept={IMAGE_ACCEPT}
        disabled={busy}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          pick(event.target.files?.[0]);
          // Cho phép chọn lại đúng file vừa rồi
          event.target.value = '';
        }}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        aria-label={value ? 'Đổi ảnh' : 'Tải ảnh lên'}
        className={cn(
          'relative flex w-full items-center justify-center overflow-hidden rounded-lg border bg-surface text-sm text-muted transition-colors hover:border-foreground/40 disabled:cursor-not-allowed',
          !value && 'border-dashed',
          className
        )}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Ảnh hiện tại"
            className={cn(
              'absolute inset-0 h-full w-full',
              contain ? 'object-contain p-2' : 'object-cover'
            )}
          />
        ) : upload.isPending ? null : (
          <span className="flex flex-col items-center gap-2 px-3 text-center">
            <ImagePlus className="h-6 w-6" />
            Chọn ảnh, tối đa {MAX_UPLOAD_MB} MB
          </span>
        )}
        {upload.isPending ? (
          <span
            role="status"
            className="absolute inset-0 flex items-center justify-center bg-surface/85 font-medium text-foreground"
          >
            Đang tải lên
          </span>
        ) : null}
      </button>
      {value ? (
        <div className="mt-2 flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => input.current?.click()}
          >
            Đổi ảnh
          </Button>
          <Button type="button" variant="ghost" disabled={busy} onClick={() => onChange('')}>
            Gỡ ảnh
          </Button>
        </div>
      ) : null}
    </div>
  );
}
