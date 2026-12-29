'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { PATH } from '@/common/constants';
import { slugify } from '@/common/helpers/format';
import type { Project } from '@/common/interfaces';
import { Button } from '@/components/ui/button';
import { Field, Input, Textarea } from '@/components/ui/field';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import ImageUpload from '@/features/admin/shared/ImageUpload';
import { useIsUploading } from '@/features/share/media/use-upload-media';
import { projectQueries } from '@/features/share/project/project.queries';
import { useSaveProject } from '@/features/share/project/use-project-mutations';
import { techStackQueries } from '@/features/share/tech-stack/tech-stack.queries';
import { projectSchema, toFormValues, type ProjectFormValues } from '../schema';
import GalleryField from './GalleryField';

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const isEdit = Boolean(project);
  const save = useSaveProject(project?.id);
  const uploading = useIsUploading();
  const { data: projects = [] } = useQuery(projectQueries.admin());
  const { data: techStacks = [] } = useQuery(techStackQueries.all());

  const {
    control,
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: toFormValues(project),
  });

  const hasMobileApp = useWatch({ control, name: 'hasMobileApp' });

  const onSubmit = (values: ProjectFormValues) => {
    if (projects.some((item) => item.slug === values.slug && item.id !== project?.id)) {
      setError('slug', { message: 'Đã có dự án dùng đường dẫn này.' }, { shouldFocus: true });
      return;
    }
    const { hasMobileApp: hasApp, appStoreUrl, googlePlayUrl } = values;
    const body = {
      ...values,
      appStoreUrl: hasApp ? appStoreUrl : '',
      googlePlayUrl: hasApp ? googlePlayUrl : '',
    };
    save.mutate(body, {
      onSuccess: () => {
        toast.success(isEdit ? 'Đã lưu dự án' : 'Đã thêm dự án', {
          description: 'Trang khách cập nhật sau khoảng 1 phút.',
        });
        router.push(PATH.ADMIN_PROJECTS);
      },
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <AdminHeading title={isEdit ? 'Sửa dự án' : 'Thêm dự án'} />

      <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0 space-y-6">
          <Field id="title" label="Tên dự án" error={errors.title?.message}>
            <Input
              id="title"
              aria-invalid={Boolean(errors.title)}
              {...register('title', {
                onChange: (event) => {
                  // Tự gợi ý đường dẫn cho tới khi người dùng tự sửa nó
                  if (!isEdit && !dirtyFields.slug) setValue('slug', slugify(event.target.value));
                },
              })}
            />
          </Field>
          <Field
            id="slug"
            label="Đường dẫn"
            error={errors.slug?.message}
            hint={
              isEdit
                ? 'Đổi đường dẫn thì link cũ đã chia sẻ sẽ không mở được nữa.'
                : 'Địa chỉ trang: /projects/duong-dan'
            }
          >
            <Input id="slug" aria-invalid={Boolean(errors.slug)} {...register('slug')} />
          </Field>
          <Field
            id="shortDescription"
            label="Mô tả ngắn"
            error={errors.shortDescription?.message}
            hint="Hiện ở danh sách dự án và kết quả tìm kiếm Google."
          >
            <Textarea
              id="shortDescription"
              rows={3}
              aria-invalid={Boolean(errors.shortDescription)}
              {...register('shortDescription')}
            />
          </Field>
          <Field
            id="content"
            label="Nội dung"
            hint="Viết bằng Markdown: ## tiêu đề, **in đậm**, - gạch đầu dòng."
          >
            <Textarea id="content" rows={16} className="font-mono" {...register('content')} />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="demoUrl" label="Link trang thật" error={errors.demoUrl?.message}>
              <Input
                id="demoUrl"
                type="url"
                placeholder="https://"
                aria-invalid={Boolean(errors.demoUrl)}
                {...register('demoUrl')}
              />
            </Field>
            <Field id="githubUrl" label="Link GitHub" error={errors.githubUrl?.message}>
              <Input
                id="githubUrl"
                type="url"
                placeholder="https://"
                aria-invalid={Boolean(errors.githubUrl)}
                {...register('githubUrl')}
              />
            </Field>
          </div>
          <fieldset className="rounded-md border bg-surface p-4">
            <legend className="sr-only">App mobile</legend>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-0.5 h-5 w-5 accent-[hsl(var(--primary))]"
                {...register('hasMobileApp')}
              />
              <span>
                <span className="block text-sm font-medium">Dự án này có app mobile</span>
                <span className="mt-0.5 block text-sm text-muted">
                  Chọn để thêm link App Store và Google Play.
                </span>
              </span>
            </label>
            {hasMobileApp ? (
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <Field
                  id="appStoreUrl"
                  label="Link App Store"
                  error={errors.appStoreUrl?.message}
                  hint="Để trống nếu chưa có bản iOS."
                >
                  <Input
                    id="appStoreUrl"
                    type="url"
                    placeholder="https://apps.apple.com/"
                    aria-invalid={Boolean(errors.appStoreUrl)}
                    {...register('appStoreUrl')}
                  />
                </Field>
                <Field
                  id="googlePlayUrl"
                  label="Link Google Play"
                  error={errors.googlePlayUrl?.message}
                  hint="Để trống nếu chưa có bản Android."
                >
                  <Input
                    id="googlePlayUrl"
                    type="url"
                    placeholder="https://play.google.com/"
                    aria-invalid={Boolean(errors.googlePlayUrl)}
                    {...register('googlePlayUrl')}
                  />
                </Field>
              </div>
            ) : null}
          </fieldset>
          <Controller
            control={control}
            name="mediaList"
            render={({ field }) => <GalleryField value={field.value} onChange={field.onChange} />}
          />
        </div>

        <div className="space-y-6">
          <Controller
            control={control}
            name="thumbnail"
            render={({ field }) => (
              <Field id="thumbnail" label="Ảnh bìa" error={errors.thumbnail?.message}>
                <ImageUpload
                  id="thumbnail"
                  folder="projects/thumbnails"
                  className="aspect-[16/10]"
                  value={field.value}
                  onChange={field.onChange}
                />
              </Field>
            )}
          />
          <label className="flex items-start gap-3 rounded-md border bg-surface p-4">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 accent-[hsl(var(--primary))]"
              {...register('published')}
            />
            <span>
              <span className="block text-sm font-medium">Hiện trên trang khách</span>
              <span className="mt-0.5 block text-sm text-muted">Bỏ chọn để lưu làm bản nháp.</span>
            </span>
          </label>
          <Field id="sortOrder" label="Thứ tự" error={errors.sortOrder?.message}>
            <Input
              id="sortOrder"
              type="number"
              aria-invalid={Boolean(errors.sortOrder)}
              {...register('sortOrder')}
            />
          </Field>
          <Controller
            control={control}
            name="techStackIds"
            render={({ field }) => (
              <fieldset>
                <legend className="mb-1.5 text-sm font-medium">Công nghệ</legend>
                {techStacks.length === 0 ? (
                  <p className="text-sm text-muted">
                    Chưa có công nghệ nào, thêm ở{' '}
                    <Link href={PATH.ADMIN_TECH_STACKS} className="text-link">
                      mục Công nghệ
                    </Link>
                    .
                  </p>
                ) : (
                  <div className="max-h-72 overflow-y-auto rounded-md border bg-surface p-2">
                    {techStacks.map((tech) => (
                      <label
                        key={tech.id}
                        className="flex cursor-pointer items-center gap-3 rounded px-2 py-2 text-sm hover:bg-foreground/[.05]"
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-[hsl(var(--primary))]"
                          checked={field.value.includes(tech.id)}
                          onChange={(event) =>
                            field.onChange(
                              event.target.checked
                                ? [...field.value, tech.id]
                                : field.value.filter((id) => id !== tech.id)
                            )
                          }
                        />
                        {tech.name}
                      </label>
                    ))}
                  </div>
                )}
              </fieldset>
            )}
          />
        </div>
      </div>

      <div className="sticky bottom-0 mt-10 flex gap-3 border-t bg-background py-4">
        <Button type="submit" disabled={save.isPending || uploading}>
          {uploading
            ? 'Đang tải ảnh'
            : save.isPending
              ? 'Đang lưu'
              : isEdit
                ? 'Lưu thay đổi'
                : 'Thêm dự án'}
        </Button>
        <Button asChild variant="ghost">
          <Link href={PATH.ADMIN_PROJECTS}>Huỷ</Link>
        </Button>
      </div>
    </form>
  );
}
