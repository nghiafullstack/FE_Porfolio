'use client';

import { useRef } from 'react';
import { ImagePlus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { MAX_UPLOAD_MB, useUploadMedia } from '@/features/share/media/use-upload-media';
import { cn } from '@/lib/utils';
import { pickAccepted, useFileDrop } from './use-file-drop';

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

  const pick = (files: File[]) => {
    const [file, ...rest] = pickAccepted(files, IMAGE_ACCEPT);
    if (!file) return;
    if (rest.length > 0) toast.info(`Ô này chỉ nhận một ảnh, đã lấy "${file.name}".`);
    upload.mutate(file, {
      onSuccess: (media) => onChange(media.url),
      onError: (error) => toast.error(error.message),
    });
  };

  const { dragging, dropProps } = useFileDrop(pick, busy);

  return (
    <div {...dropProps}>
      <input
        ref={input}
        id={id}
        type="file"
        accept={IMAGE_ACCEPT}
        disabled={busy}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          pick(Array.from(event.target.files ?? []));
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
          dragging && 'border-primary',
          className
        )}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Ảnh hiện tại"
            draggable={false}
            className={cn(
              'absolute inset-0 h-full w-full',
              contain ? 'object-contain p-2' : 'object-cover'
            )}
          />
        ) : upload.isPending ? null : (
          <span className="flex flex-col items-center gap-2 px-3 text-center">
            <ImagePlus className="h-6 w-6" />
            Kéo ảnh vào đây hoặc bấm để chọn, tối đa {MAX_UPLOAD_MB} MB
          </span>
        )}
        {dragging ? (
          <span className="absolute inset-0 flex items-center justify-center bg-surface/85 font-medium text-foreground">
            Thả ảnh vào đây
          </span>
        ) : null}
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
