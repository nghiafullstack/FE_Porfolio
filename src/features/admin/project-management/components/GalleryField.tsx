'use client';

import { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { toast } from 'sonner';
import type { ProjectMedia } from '@/common/interfaces';
import { IMAGE_ACCEPT } from '@/features/admin/shared/ImageUpload';
import { MAX_UPLOAD_MB, useUploadMedia } from '@/features/share/media/use-upload-media';

interface GalleryFieldProps {
  value: ProjectMedia[];
  onChange: (value: ProjectMedia[]) => void;
}

export default function GalleryField({ value, onChange }: GalleryFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const upload = useUploadMedia('projects/gallery');

  const addFiles = async (files: File[]) => {
    let items = value;
    // Lần lượt từng file: ảnh giữ đúng thứ tự đã chọn, file lỗi không làm mất file khác
    for (const file of files) {
      try {
        const media = await upload.mutateAsync(file);
        items = [
          ...items,
          {
            mediaUrl: media.url,
            mediaType: file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE',
            thumbnail: false,
          },
        ];
        onChange(items);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : `Không tải được "${file.name}"`);
      }
    }
  };

  return (
    <fieldset>
      <legend className="text-sm font-medium">Ảnh và video trong bài</legend>
      <p className="mt-1 text-sm text-muted">
        {`Chọn được nhiều file cùng lúc, mỗi file tối đa ${MAX_UPLOAD_MB} MB.`}
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {value.map((media, index) => (
          <li
            key={media.mediaUrl}
            className="relative aspect-video overflow-hidden rounded-md border bg-surface"
          >
            {media.mediaType === 'VIDEO' ? (
              <video
                src={media.mediaUrl}
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={media.mediaUrl} alt="" className="h-full w-full object-cover" />
            )}
            <button
              type="button"
              disabled={upload.isPending}
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              aria-label={`Bỏ file số ${index + 1}`}
              className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-md bg-night/80 text-white hover:bg-night"
            >
              <X className="h-4 w-4" />
            </button>
          </li>
        ))}
        <li>
          <input
            ref={input}
            type="file"
            multiple
            accept={`${IMAGE_ACCEPT},video/mp4,video/quicktime,video/webm`}
            aria-label="Chọn ảnh hoặc video"
            tabIndex={-1}
            className="sr-only"
            onChange={(event) => {
              const files = Array.from(event.target.files ?? []);
              event.target.value = '';
              void addFiles(files);
            }}
          />
          <button
            type="button"
            disabled={upload.isPending}
            onClick={() => input.current?.click()}
            className="flex aspect-video w-full flex-col items-center justify-center gap-1.5 rounded-md border border-dashed bg-surface text-sm text-muted hover:border-foreground/40"
          >
            <ImagePlus className="h-5 w-5" />
            {upload.isPending ? 'Đang tải lên' : 'Thêm file'}
          </button>
        </li>
      </ul>
    </fieldset>
  );
}
