'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { ApiError } from '@/common/fetch';
import type { TechStack } from '@/common/interfaces';
import { Button } from '@/components/ui/button';
import { Field, Input, Select } from '@/components/ui/field';
import ImageUpload from '@/features/admin/shared/ImageUpload';
import { useIsUploading } from '@/features/share/media/use-upload-media';
import { TECH_CATEGORIES } from '@/features/share/tech-stack/tech-stack.queries';
import { useSaveTechStack } from '@/features/share/tech-stack/use-tech-stack-mutations';

const schema = z.object({
  name: z.string().trim().min(1, 'Nhập tên công nghệ.').max(100, 'Tên quá dài.'),
  category: z.enum(['FRONTEND', 'BACKEND', 'DATABASE', 'TOOLS', 'OTHERS']),
  iconUrl: z.string(),
});

type FormValues = z.infer<typeof schema>;

interface TechStackFormProps {
  /** Có thì là sửa, không có thì là thêm mới. */
  item?: TechStack;
  /** Gọi khi lưu xong hoặc huỷ sửa. */
  onDone: () => void;
}

export default function TechStackForm({ item, onDone }: TechStackFormProps) {
  const save = useSaveTechStack(item?.id);
  const uploading = useIsUploading();
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: item?.name ?? '',
      category: item?.category ?? 'FRONTEND',
      iconUrl: item?.iconUrl ?? '',
    },
  });

  const onSubmit = (values: FormValues) =>
    save.mutate(
      { ...values, iconUrl: values.iconUrl || null, proficiency: item?.proficiency ?? null },
      {
        onSuccess: () => {
          toast.success(item ? `Đã lưu ${values.name}` : `Đã thêm ${values.name}`);
          // Giữ nguyên nhóm để thêm liên tiếp nhiều công nghệ cho nhanh
          reset({ name: '', category: values.category, iconUrl: '' });
          onDone();
        },
        onError: (err) => {
          if (err instanceof ApiError && err.status === 409) {
            setError('name', { message: 'Đã có công nghệ tên này.' }, { shouldFocus: true });
          } else {
            toast.error(err.message);
          }
        },
      }
    );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <h2 className="text-xl">{item ? 'Sửa công nghệ' : 'Thêm công nghệ'}</h2>
      <Field id="name" label="Tên" error={errors.name?.message}>
        <Input
          id="name"
          autoFocus={Boolean(item)}
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
      </Field>
      <Field id="category" label="Nhóm">
        <Select id="category" {...register('category')}>
          {TECH_CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </Select>
      </Field>
      <Controller
        control={control}
        name="iconUrl"
        render={({ field }) => (
          <Field id="iconUrl" label="Logo" hint="PNG hoặc WebP nền trong suốt. Không nhận SVG.">
            <ImageUpload
              id="iconUrl"
              folder="tech-stacks"
              className="aspect-square max-w-36"
              contain
              value={field.value}
              onChange={field.onChange}
            />
          </Field>
        )}
      />
      <div className="flex gap-3">
        <Button type="submit" className="flex-1" disabled={save.isPending || uploading}>
          {uploading
            ? 'Đang tải ảnh'
            : save.isPending
              ? 'Đang lưu'
              : item
                ? 'Lưu thay đổi'
                : 'Thêm công nghệ'}
        </Button>
        {item ? (
          <Button type="button" variant="outline" disabled={save.isPending} onClick={onDone}>
            Huỷ
          </Button>
        ) : null}
      </div>
    </form>
  );
}
