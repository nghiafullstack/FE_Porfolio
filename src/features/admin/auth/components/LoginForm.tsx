'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { PATH } from '@/common/constants';
import { ApiError } from '@/common/fetch';
import { useToken } from '@/lib/hooks/useToken';
import type { LoginRequest } from '@/common/interfaces';
import { Button } from '@/components/ui/button';
import { Field, Input } from '@/components/ui/field';
import { useLogin } from '@/features/share/auth/use-auth';

const schema = z.object({
  username: z.string().trim().min(1, 'Nhập tên đăng nhập.'),
  password: z.string().min(1, 'Nhập mật khẩu.'),
});

export default function LoginForm() {
  const router = useRouter();
  const token = useToken();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (token) router.replace(PATH.ADMIN_DASHBOARD);
  }, [token, router]);

  const wrongPassword = login.error instanceof ApiError && login.error.status === 401;

  return (
    <main className="container flex min-h-dvh items-center justify-center py-12">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl">Đăng nhập quản trị</h1>
        <form
          noValidate
          onSubmit={handleSubmit((values) => login.mutate(values))}
          className="mt-8 space-y-5"
        >
          <Field id="username" label="Tên đăng nhập" error={errors.username?.message}>
            <Input
              id="username"
              autoComplete="username"
              autoCapitalize="none"
              aria-invalid={Boolean(errors.username)}
              {...register('username')}
            />
          </Field>
          <Field id="password" label="Mật khẩu" error={errors.password?.message}>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </Field>
          {login.error ? (
            <p role="alert" className="text-sm text-destructive">
              {wrongPassword ? 'Tên đăng nhập hoặc mật khẩu không đúng.' : login.error.message}
            </p>
          ) : null}
          <Button type="submit" size="lg" className="w-full" disabled={login.isPending}>
            {login.isPending ? 'Đang đăng nhập' : 'Đăng nhập'}
          </Button>
        </form>
        <Link
          href={PATH.HOME}
          className="mt-8 inline-block text-sm text-muted hover:text-foreground"
        >
          Về trang portfolio
        </Link>
      </div>
    </main>
  );
}
