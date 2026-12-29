'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { PATH, SITE } from '@/common/constants';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/field';
import { contactService } from '@/features/share/contact/contact.service';

const SUBJECTS = [
  'Website và web app',
  'Ứng dụng di động',
  'Tuyển dụng hoặc outsource',
  'Việc khác',
];

const schema = z.object({
  fullName: z.string().trim().min(2, 'Bạn cho tôi biết tên nhé.').max(100, 'Tên quá dài.'),
  email: z.string().trim().email('Email chưa đúng định dạng.').max(255, 'Email quá dài.'),
  phone: z
    .string()
    .trim()
    .regex(/^$|^[+\d][\d\s.()-]{7,18}$/, 'Số điện thoại chưa đúng.'),
  subject: z.string(),
  message: z
    .string()
    .trim()
    .min(10, 'Bạn viết thêm vài chữ để tôi hiểu nhu cầu nhé.')
    // Backend nhận tối đa 5000 ký tự, chừa chỗ cho dòng số điện thoại
    .max(4900, 'Nội dung tối đa 4900 ký tự.'),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', phone: '', subject: SUBJECTS[0], message: '' },
  });

  const send = useMutation({
    mutationFn: ({ phone, message, ...rest }: FormValues) =>
      contactService.send({
        ...rest,
        // Backend chưa có cột số điện thoại nên ghi vào đầu nội dung
        message: phone ? `Số điện thoại: ${phone}\n\n${message}` : message,
      }),
    onSuccess: () => reset(),
  });

  if (send.isSuccess) {
    return (
      <div role="status" className="self-start border-t-2 border-success pt-6">
        <h2 className="text-2xl">Đã nhận được lời nhắn của bạn</h2>
        <p className="mt-3 max-w-[50ch] text-muted">
          Tôi sẽ trả lời qua email bạn để lại, thường trong vòng 24 giờ.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => send.reset()}>
          Gửi lời nhắn khác
        </Button>
      </div>
    );
  }

  const field = (name: keyof FormValues) => ({
    id: name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-note` : undefined,
    ...register(name),
  });

  return (
    <form noValidate onSubmit={handleSubmit((values) => send.mutate(values))} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Họ và tên" error={errors.fullName?.message}>
          <Input autoComplete="name" {...field('fullName')} />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...field('email')} />
        </Field>
        <Field id="phone" label="Số điện thoại (không bắt buộc)" error={errors.phone?.message}>
          <Input type="tel" autoComplete="tel" {...field('phone')} />
        </Field>
        <Field id="subject" label="Bạn cần gì?">
          <Select {...field('subject')}>
            {SUBJECTS.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </Select>
        </Field>
      </div>
      <Field id="message" label="Nội dung" error={errors.message?.message}>
        <Textarea
          rows={7}
          placeholder="Mục tiêu, phạm vi công việc, thời gian mong muốn"
          {...field('message')}
        />
      </Field>

      {send.error ? (
        <p role="alert" className="text-destructive">
          {send.error.message} Bạn có thể gửi thẳng tới{' '}
          <a href={`mailto:${SITE.email}`} className="underline">
            {SITE.email}
          </a>
          .
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" size="lg" disabled={send.isPending}>
          {send.isPending ? 'Đang gửi' : 'Gửi lời nhắn'}
        </Button>
        <p className="text-sm text-muted">
          Thông tin chỉ dùng để trả lời bạn.{' '}
          <Link href={PATH.PRIVACY} className="underline underline-offset-2">
            Chính sách bảo mật
          </Link>
        </p>
      </div>
    </form>
  );
}
