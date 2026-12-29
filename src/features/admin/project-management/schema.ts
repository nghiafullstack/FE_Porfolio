import { z } from 'zod';
import type { Project } from '@/common/interfaces';

const optionalUrl = z
  .string()
  .trim()
  .max(255, 'Đường dẫn quá dài.')
  .regex(/^$|^https?:\/\/\S+$/, 'Đường dẫn phải bắt đầu bằng http:// hoặc https://');

const APP_STORE_URL = /^https:\/\/(apps|itunes|testflight)\.apple\.com\/\S+$/;
const GOOGLE_PLAY_URL = /^https:\/\/play\.google\.com\/\S+$/;

const baseSchema = z.object({
  title: z.string().trim().min(1, 'Nhập tên dự án.').max(255, 'Tên quá dài.'),
  slug: z
    .string()
    .trim()
    // Cột page_url của SEO chứa cả /projects/ nên chừa chỗ
    .max(200, 'Đường dẫn tối đa 200 ký tự.')
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Chỉ dùng chữ thường không dấu, số và dấu gạch ngang.')
    // Trùng với API /projects/admin của backend
    .refine((value) => value !== 'admin', 'Đường dẫn này đã được hệ thống dùng.'),
  shortDescription: z
    .string()
    .trim()
    .min(1, 'Viết một, hai câu mô tả.')
    .max(1000, 'Tối đa 1000 ký tự.'),
  content: z.string(),
  thumbnail: z.string().min(1, 'Tải ảnh bìa lên.'),
  githubUrl: optionalUrl,
  demoUrl: optionalUrl,
  hasMobileApp: z.boolean(),
  appStoreUrl: z.string().trim(),
  googlePlayUrl: z.string().trim(),
  published: z.boolean(),
  sortOrder: z.coerce
    .number({ message: 'Nhập một số.' })
    .int('Nhập số nguyên.')
    .min(-9999, 'Số quá nhỏ.')
    .max(9999, 'Số quá lớn.'),
  techStackIds: z.array(z.number()),
  mediaList: z.array(
    z.object({
      mediaUrl: z.string(),
      mediaType: z.enum(['IMAGE', 'VIDEO']),
      thumbnail: z.boolean(),
    })
  ),
});

// Chỉ kiểm link khi có app: lúc bỏ chọn, hai ô này bị ẩn nên không được chặn việc lưu
export const projectSchema = baseSchema.superRefine((values, ctx) => {
  if (!values.hasMobileApp) return;
  const check = (path: 'appStoreUrl' | 'googlePlayUrl', pattern: RegExp, message: string) => {
    const url = values[path];
    if (!url) return;
    if (!pattern.test(url)) ctx.addIssue({ code: 'custom', path: [path], message });
    else if (url.length > 255) {
      ctx.addIssue({ code: 'custom', path: [path], message: 'Đường dẫn quá dài.' });
    }
  };
  check('appStoreUrl', APP_STORE_URL, 'Link phải có dạng https://apps.apple.com/...');
  check('googlePlayUrl', GOOGLE_PLAY_URL, 'Link phải có dạng https://play.google.com/...');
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
    hasMobileApp: project?.hasMobileApp ?? false,
    appStoreUrl: project?.appStoreUrl ?? '',
    googlePlayUrl: project?.googlePlayUrl ?? '',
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
