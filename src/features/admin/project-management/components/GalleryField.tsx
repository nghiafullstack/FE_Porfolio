'use client';

import { useEffect, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { toast } from 'sonner';
import { ApiError } from '@/common/fetch';
import type { ProjectMedia } from '@/common/interfaces';
import { IMAGE_ACCEPT } from '@/features/admin/shared/ImageUpload';
import { pickAccepted, useFileDrop } from '@/features/admin/shared/use-file-drop';
import { MAX_UPLOAD_MB, useUploadMedia } from '@/features/share/media/use-upload-media';
import { cn } from '@/lib/utils';

const ACCEPT = `${IMAGE_ACCEPT},video/mp4,video/quicktime,video/webm`;

interface GalleryFieldProps {
  value: ProjectMedia[];
  onChange: (value: ProjectMedia[]) => void;
}

export default function GalleryField({ value, onChange }: GalleryFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const upload = useUploadMedia('projects/gallery');
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const queue = useRef<File[]>([]);
  const running = useRef(false);
  const mounted = useRef(true);
  // Danh sách mới nhất, để bỏ bớt ảnh hoặc thả thêm trong lúc đang tải không ghi đè lên nhau
  const latest = useRef(value);

  useEffect(() => {
    latest.current = value;
  }, [value]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const commit = (items: ProjectMedia[]) => {
    latest.current = items;
    onChange(items);
  };

  const addFiles = async (picked: File[]) => {
    const files = pickAccepted(picked, ACCEPT);
    if (files.length === 0) return;
    queue.current.push(...files);
    setProgress((prev) => ({ done: prev?.done ?? 0, total: (prev?.total ?? 0) + files.length }));
    // Đang tải dở thì vòng lặp bên dưới tự lấy tiếp các file vừa thêm
    if (running.current) return;

    running.current = true;
    const failed: string[] = [];
    let reason = '';
    // Lần lượt từng file: giữ đúng thứ tự, không dồn việc nén ảnh lên máy chủ cùng lúc
    while (mounted.current && queue.current.length > 0) {
      const file = queue.current.shift()!;
      try {
        const media = await upload.mutateAsync(file);
        if (!mounted.current) break;
        commit([
          ...latest.current,
          {
            mediaUrl: media.url,
            mediaType: file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE',
            thumbnail: false,
          },
        ]);
      } catch (error) {
        failed.push(file.name);
        reason = error instanceof Error ? error.message : '';
        // Hết phiên đăng nhập thì các file sau cũng sẽ lỗi
        if (error instanceof ApiError && error.status === 401) break;
      }
      setProgress((prev) => prev && { ...prev, done: prev.done + 1 });
    }
    queue.current = [];
    running.current = false;
    setProgress(null);
    if (failed.length > 0) {
      toast.error(`Không tải được ${failed.length} file: ${failed.join(', ')}`, {
        description: reason,
      });
    }
  };

  const { dragging, dropProps } = useFileDrop((files) => void addFiles(files));

  return (
    <fieldset {...dropProps}>
      <legend className="text-sm font-medium">Ảnh và video trong bài</legend>
      <input
        ref={input}
        type="file"
        multiple
        accept={ACCEPT}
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
        onClick={() => input.current?.click()}
        className={cn(
          'mt-3 flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed bg-surface px-4 py-9 text-center text-sm text-muted transition-colors hover:border-foreground/40',
          dragging && 'border-primary bg-primary/10 text-foreground'
        )}
      >
        <ImagePlus className="h-6 w-6" />
        <span role="status" className="font-medium text-foreground">
          {dragging
            ? 'Thả ra để tải lên'
            : progress
              ? `Đang tải lên ${Math.min(progress.done + 1, progress.total)}/${progress.total}`
              : 'Kéo nhiều ảnh, video vào đây hoặc bấm để chọn'}
        </span>
        <span>{`Mỗi file tối đa ${MAX_UPLOAD_MB} MB`}</span>
      </button>
      {value.length > 0 ? (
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
                <img
                  src={media.mediaUrl}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() =>
                  commit(latest.current.filter((item) => item.mediaUrl !== media.mediaUrl))
                }
                aria-label={`Bỏ file số ${index + 1}`}
                className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-md bg-night/80 text-white hover:bg-night"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </fieldset>
  );
}
