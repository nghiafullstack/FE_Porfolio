import { z } from 'zod';
import type { Project } from '@/common/interfaces';

const optionalUrl = z
  .string()
  .trim()
  .regex(/^$|^https?:\/\/\S+$/, 'Đường dẫn phải bắt đầu bằng http:// hoặc https://');

export const projectSchema = z.object({
  title: z.string().trim().min(1, 'Nhập tên dự án.').max(255, 'Tên quá dài.'),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Chỉ dùng chữ thường không dấu, số và dấu gạch ngang.')
    // Trùng với API /projects/admin của backend
    .refine((value) => value !== 'admin', 'Đường dẫn này đã được hệ thống dùng.'),
  shortDescription: z.string().trim().min(1, 'Viết một, hai câu mô tả.'),
  content: z.string(),
  thumbnail: z.string().min(1, 'Tải ảnh bìa lên.'),
  githubUrl: optionalUrl,
  demoUrl: optionalUrl,
  published: z.boolean(),
  sortOrder: z.coerce.number({ message: 'Nhập một số.' }).int('Nhập số nguyên.'),
  techStackIds: z.array(z.number()),
  mediaList: z.array(
    z.object({
      mediaUrl: z.string(),
      mediaType: z.enum(['IMAGE', 'VIDEO']),
      thumbnail: z.boolean(),
    })
  ),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export function toFormValues(project?: Project): ProjectFormValues {
  return {
    title: project?.title ?? '',
    slug: project?.slug ?? '',
    shortDescription: project?.shortDescription ?? '',
    content: project?.content ?? '',
    thumbnail: project?.thumbnail ?? '',
    githubUrl: project?.githubUrl ?? '',
    demoUrl: project?.demoUrl ?? '',
    published: project?.published ?? true,
    sortOrder: project?.sortOrder ?? 0,
    techStackIds: project?.techStacks.map((tech) => tech.id) ?? [],
    mediaList:
      project?.mediaList.map(({ mediaUrl, mediaType, thumbnail }) => ({
        mediaUrl,
        mediaType,
        thumbnail,
      })) ?? [],
  };
}
