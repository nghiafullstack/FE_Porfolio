'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { SITE_URL } from '@/common/constants';
import type { SeoMetadata } from '@/common/interfaces';
import { Button } from '@/components/ui/button';
import { Field, Input, Textarea } from '@/components/ui/field';
import ImageUpload from '@/features/admin/shared/ImageUpload';
import { useIsUploading } from '@/features/share/media/use-upload-media';
import { useSaveSeo } from '@/features/share/seo/use-save-seo';

// Cột trong cơ sở dữ liệu là VARCHAR(255)
const short = z.string().trim().max(255, 'Tối đa 255 ký tự.');

const schema = z.object({
  title: short,
  description: z.string().trim().max(1000, 'Tối đa 1000 ký tự.'),
  keywords: short,
  ogImage: short,
  canonicalUrl: short.regex(/^$|^https?:\/\/\S+$/, 'Phải bắt đầu bằng http:// hoặc https://'),
  h1Override: short,
});

type FormValues = z.infer<typeof schema>;

interface SeoFormProps {
  url: string;
  seo: SeoMetadata | null;
  showH1: boolean;
}

export default function SeoForm({ url, seo, showH1 }: SeoFormProps) {
  const save = useSaveSeo();
  const uploading = useIsUploading();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: seo?.title ?? '',
      description: seo?.description ?? '',
      keywords: seo?.keywords ?? '',
      ogImage: seo?.ogImage ?? '',
      canonicalUrl: seo?.canonicalUrl ?? '',
      h1Override: seo?.h1Override ?? '',
    },
  });
  const [title, description] = useWatch({ control, name: ['title', 'description'] });

  const onSubmit = (values: FormValues) =>
    save.mutate(
      { pageUrl: url, ...values },
      {
        onSuccess: () =>
          toast.success('Đã lưu SEO', { description: 'Trang khách cập nhật sau khoảng 1 phút.' }),
        onError: (error) => toast.error(error.message),
      }
    );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
      <Field
        id="title"
        label="Tiêu đề"
        error={errors.title?.message}
        hint={`${title.length} ký tự. Google thường cắt sau khoảng 60.`}
      >
        <Input id="title" aria-invalid={Boolean(errors.title)} {...register('title')} />
      </Field>
      <Field
        id="description"
        label="Mô tả"
        error={errors.description?.message}
        hint={`${description.length} ký tự. Google thường cắt sau khoảng 160.`}
      >
        <Textarea
          id="description"
          aria-invalid={Boolean(errors.description)}
          {...register('description')}
        />
      </Field>
      {showH1 ? (
        <Field
          id="h1Override"
          label="Tiêu đề lớn trên trang"
          error={errors.h1Override?.message}
          hint="Thay dòng chữ to nhất ở đầu trang."
        >
          <Input id="h1Override" {...register('h1Override')} />
        </Field>
      ) : null}
      <Controller
        control={control}
        name="ogImage"
        render={({ field }) => (
          <Field
            id="ogImage"
            label="Ảnh khi chia sẻ link"
            hint="Nên dùng ảnh 1200 x 630."
            error={errors.ogImage?.message}
            className="max-w-sm"
          >
            <ImageUpload
              id="ogImage"
              folder="seo"
              className="aspect-[1200/630]"
              value={field.value}
              onChange={field.onChange}
            />
          </Field>
        )}
      />
      <Field id="keywords" label="Từ khoá" error={errors.keywords?.message}>
        <Input id="keywords" {...register('keywords')} />
      </Field>
      <Field
        id="canonicalUrl"
        label="Link gốc (canonical)"
        error={errors.canonicalUrl?.message}
        hint={`Để trống thì dùng ${SITE_URL}${url}`}
      >
        <Input
          id="canonicalUrl"
          type="url"
          aria-invalid={Boolean(errors.canonicalUrl)}
          {...register('canonicalUrl')}
        />
      </Field>
      <Button type="submit" disabled={save.isPending || uploading}>
        {uploading ? 'Đang tải ảnh' : save.isPending ? 'Đang lưu' : 'Lưu SEO'}
      </Button>
    </form>
  );
}
