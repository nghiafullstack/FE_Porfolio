'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ConfirmDelete from './ConfirmDelete';

interface RowActionsProps {
  name: string;
  deleteNote: string;
  disabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

/** Cặp nút sửa và xoá ở cuối mỗi dòng danh sách. */
export default function RowActions({
  name,
  deleteNote,
  disabled,
  onEdit,
  onDelete,
}: RowActionsProps) {
  return (
    <div className="flex shrink-0">
      <Button variant="ghost" size="icon" onClick={onEdit} aria-label={`Sửa ${name}`}>
        <Pencil />
      </Button>
      <ConfirmDelete
        title={`Xoá "${name}"?`}
        description={deleteNote}
        onConfirm={onDelete}
        trigger={
          <Button variant="ghost" size="icon" disabled={disabled} aria-label={`Xoá ${name}`}>
            <Trash2 />
          </Button>
        }
      />
    </div>
  );
}
