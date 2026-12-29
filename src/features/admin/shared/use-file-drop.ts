'use client';

import { useEffect, useState, type DragEvent } from 'react';
import { toast } from 'sonner';

const hasFiles = (event: { dataTransfer: DataTransfer | null }) =>
  Boolean(event.dataTransfer?.types.includes('Files'));

/** Thả trượt ra ngoài khung thì trình duyệt sẽ mở file đó và mất form đang nhập, nên phải chặn. */
function blockStrayDrop(event: globalThis.DragEvent) {
  if (!event.defaultPrevented && hasFiles(event)) {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
  }
}

/** Bỏ các file sai định dạng và báo tên, trả về các file dùng được. */
export function pickAccepted(files: File[], accept: string) {
  const types = accept.split(',');
  const rejected = files.filter((file) => !types.includes(file.type));
  if (rejected.length > 0) {
    toast.error(`Bỏ qua ${rejected.length} file không đúng định dạng`, {
      description: rejected.map((file) => file.name).join(', '),
    });
  }
  return files.filter((file) => types.includes(file.type));
}

export function useFileDrop(onFiles: (files: File[]) => void, disabled = false) {
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    window.addEventListener('dragover', blockStrayDrop);
    window.addEventListener('drop', blockStrayDrop);
    return () => {
      window.removeEventListener('dragover', blockStrayDrop);
      window.removeEventListener('drop', blockStrayDrop);
    };
  }, []);

  const onDragOver = (event: DragEvent) => {
    if (disabled || !hasFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    setDragging(true);
  };

  return {
    dragging: dragging && !disabled,
    dropProps: {
      onDragEnter: onDragOver,
      onDragOver,
      onDragLeave: (event: DragEvent) => {
        // Đi qua phần tử con bên trong khung thì chưa tính là rời khung
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      },
      onDrop: (event: DragEvent) => {
        setDragging(false);
        if (disabled || !hasFiles(event)) return;
        event.preventDefault();
        onFiles(Array.from(event.dataTransfer.files));
      },
    },
  };
}
