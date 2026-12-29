'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import type { Certificate } from '@/common/interfaces';
import { Button } from '@/components/ui/button';
import { Field, Input } from '@/components/ui/field';
import ImageUpload from '@/features/admin/shared/ImageUpload';
import { useIsUploading } from '@/features/share/media/use-upload-media';
import { useSaveCertificate } from '@/features/share/certificate/use-certificate-mutations';

const schema = z
  .object({
    name: z.string().trim().min(1, 'Nhập tên chứng chỉ.').max(255, 'Tên quá dài.'),
    organization: z.string().trim().min(1, 'Nhập nơi cấp.').max(255, 'Tên quá dài.'),
    issueDate: z.string(),
    expirationDate: z.string(),
    credentialUrl: z
      .string()
      .trim()
      .max(255, 'Đường dẫn quá dài.')
      .regex(/^$|^https?:\/\/\S+$/, 'Đường dẫn phải bắt đầu bằng http:// hoặc https://'),
    imageUrl: z.string(),
  })
  .refine((v) => !v.issueDate || !v.expirationDate || v.expirationDate >= v.issueDate, {
    path: ['expirationDate'],
    message: 'Ngày hết hạn phải sau ngày cấp.',
  });

type FormValues = z.infer<typeof schema>;

const toFormValues = (item?: Certificate): FormValues => ({
  name: item?.name ?? '',
  organization: item?.organization ?? '',
  issueDate: item?.issueDate ?? '',
  expirationDate: item?.expirationDate ?? '',
  credentialUrl: item?.credentialUrl ?? '',
  imageUrl: item?.imageUrl ?? '',
});

interface CertificateFormProps {
  /** Có thì là sửa, không có thì là thêm mới. */
  item?: Certificate;
  /** Gọi khi lưu xong hoặc huỷ sửa. */
  onDone: () => void;
}

export default function CertificateForm({ item, onDone }: CertificateFormProps) {
  const save = useSaveCertificate(item?.id);
  const uploading = useIsUploading();
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: toFormValues(item) });

  const onSubmit = (values: FormValues) =>
    save.mutate(
      {
        ...values,
        issueDate: values.issueDate || null,
        expirationDate: values.expirationDate || null,
        credentialUrl: values.credentialUrl || null,
        imageUrl: values.imageUrl || null,
      },
      {
        onSuccess: () => {
          toast.success(item ? 'Đã lưu chứng chỉ' : 'Đã thêm chứng chỉ');
          reset(toFormValues());
          onDone();
        },
        onError: (err) => toast.error(err.message),
      }
    );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <h2 className="text-xl">{item ? 'Sửa chứng chỉ' : 'Thêm chứng chỉ'}</h2>
      <Field id="name" label="Tên chứng chỉ" error={errors.name?.message}>
        <Input
          id="name"
          autoFocus={Boolean(item)}
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
      </Field>
      <Field id="organization" label="Nơi cấp" error={errors.organization?.message}>
        <Input
          id="organization"
          aria-invalid={Boolean(errors.organization)}
          {...register('organization')}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field id="issueDate" label="Ngày cấp">
          <Input id="issueDate" type="date" {...register('issueDate')} />
        </Field>
        <Field id="expirationDate" label="Hết hạn" error={errors.expirationDate?.message}>
          <Input
            id="expirationDate"
            type="date"
            aria-invalid={Boolean(errors.expirationDate)}
            {...register('expirationDate')}
          />
        </Field>
      </div>
      <Field id="credentialUrl" label="Link xác minh" error={errors.credentialUrl?.message}>
        <Input
          id="credentialUrl"
          type="url"
          placeholder="https://"
          aria-invalid={Boolean(errors.credentialUrl)}
          {...register('credentialUrl')}
        />
      </Field>
      <Controller
        control={control}
        name="imageUrl"
        render={({ field }) => (
          <Field id="imageUrl" label="Ảnh chứng chỉ">
            <ImageUpload
              id="imageUrl"
              folder="certificates"
              className="aspect-[4/3]"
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
                : 'Thêm chứng chỉ'}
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
