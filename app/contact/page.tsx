'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  ChevronDown,
  Clock,
  Facebook,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SITE } from '@/lib/config';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdyRWebqbQ9lz0y9Fl4TiQQLUZgM1rhP9PN0ow7dxaGVMPp1A/formResponse';

const FIELD_IDS = {
  name: 'entry.220540692',
  email: 'entry.593241985',
  phone: 'entry.1481180295',
  subject: 'entry.1282091042',
  message: 'entry.453793289',
} as const;

const subjects = [
  { value: 'Thiết kế Website', label: 'Thiết kế Website & Web App' },
  { value: 'Phát triển App Mobile', label: 'Phát triển Mobile Application' },
  { value: 'Hợp tác tuyển dụng', label: 'Hợp tác tuyển dụng / Outsourcing' },
  { value: 'Khác', label: 'Yêu cầu khác' },
];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: subjects[0].value,
  message: '',
};

const contactChannels = [
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: 'Điện thoại', value: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { icon: MapPin, label: 'Khu vực', value: SITE.location },
];

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: SITE.linkedin },
  { icon: Github, label: 'GitHub', href: SITE.github },
  { icon: Facebook, label: 'Facebook', href: SITE.facebook },
];

export default function ContactPage() {
  const [formData, setFormData] = useState(emptyForm);

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: typeof emptyForm) => {
      const body = new URLSearchParams();
      body.append(FIELD_IDS.name, data.name);
      body.append(FIELD_IDS.email, data.email);
      body.append(FIELD_IDS.phone, data.phone);
      body.append(FIELD_IDS.subject, data.subject);
      body.append(FIELD_IDS.message, data.message);

      // Google Form chặn CORS nên chỉ gửi được ở chế độ no-cors, không đọc được response
      await fetch(GOOGLE_FORM_URL, { method: 'POST', mode: 'no-cors', body });
    },
    onSuccess: () => {
      toast.success('Đã gửi thành công', {
        description: 'Cảm ơn bạn, tôi sẽ phản hồi trong vòng 24 giờ.',
      });
      setFormData(emptyForm);
    },
    onError: () => {
      toast.error('Gửi không thành công', {
        description: 'Bạn kiểm tra lại kết nối mạng hoặc email trực tiếp cho tôi nhé.',
      });
    },
  });

  const update = (field: keyof typeof emptyForm) => (value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const inputClass = 'h-12 rounded-xl border-border bg-background';
  const labelClass = 'mb-2 block text-sm font-medium';

  return (
    <div className="px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">Liên hệ</span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Kể tôi nghe về dự án của bạn
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Dù là một website mới, một hệ thống cần nâng cấp hay chỉ là câu hỏi kỹ thuật, cứ gửi cho
            tôi. Tôi thường phản hồi trong vòng 24 giờ.
          </p>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="space-y-8">
            <ul className="space-y-4">
              {contactChannels.map((channel) => (
                <li
                  key={channel.label}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <channel.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{channel.label}</p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="block truncate text-sm font-medium transition-colors hover:text-primary"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium">{channel.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-5">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <p className="text-sm text-muted-foreground">
                Thời gian phản hồi trung bình: <span className="font-medium text-foreground">
                  dưới 24 giờ
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </aside>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              mutate(formData);
            }}
            className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Họ và tên
                </label>
                <Input
                  id="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(event) => update('name')(event.target.value)}
                  placeholder="Nguyễn Văn A"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) => update('email')(event.target.value)}
                  placeholder="ban@congty.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Số điện thoại
                </label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(event) => update('phone')(event.target.value)}
                  placeholder="03xx xxx xxx"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>
                  Loại hình hợp tác
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(event) => update('subject')(event.target.value)}
                    className="h-12 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-10 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {subjects.map((subject) => (
                      <option key={subject.value} value={subject.value}>
                        {subject.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Mô tả dự án
              </label>
              <Textarea
                id="message"
                required
                minLength={10}
                value={formData.message}
                onChange={(event) => update('message')(event.target.value)}
                placeholder="Mục tiêu của dự án, phạm vi công việc, thời gian mong muốn..."
                className="min-h-[160px] rounded-xl border-border bg-background leading-relaxed"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Càng chi tiết, tôi càng đưa ra được hướng triển khai sát với nhu cầu của bạn.
              </p>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="h-12 w-full rounded-xl text-sm font-medium sm:w-auto sm:px-8"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang gửi...
                </>
              ) : (
                <>
                  Gửi yêu cầu
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
