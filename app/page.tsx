'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Building2,
  Gauge,
  Github,
  Mail,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import SmartImage from '@/components/SmartImage';
import ProjectCard from '@/components/ProjectCard';
import TechMarquee from '@/components/TechMarquee';
import { Skeleton } from '@/components/ui/skeleton';
import { useCertificates, useProjects, useSeo, useTechStacks } from '@/hooks/queries';
import { SITE } from '@/lib/config';

const timeline = [
  {
    period: '05/2026 — nay',
    role: 'Tech Lead, Rencity',
    detail: 'Dẫn dắt kỹ thuật sản phẩm, từ kiến trúc hệ thống đến khi chạy thật.',
    active: true,
  },
  {
    period: '2024 — nay',
    role: 'Freelance Fullstack Developer',
    detail:
      'Xây dựng website và hệ thống quản trị cho khách hàng vừa và nhỏ. Nhận dự án chọn lọc bên cạnh công việc chính.',
    active: true,
  },
  {
    period: '2022 — 2023',
    role: 'Trưởng phòng kỹ thuật máy tính',
    detail: 'Quản lý hạ tầng, vận hành thiết bị và hỗ trợ kỹ thuật cho toàn bộ hệ thống.',
    active: false,
  },
];

const principles = [
  {
    icon: Braces,
    title: 'Code sạch, dễ bảo trì',
    description:
      'Cấu trúc rõ ràng, đặt tên nhất quán và tách lớp hợp lý để người sau đọc vào là hiểu ngay.',
  },
  {
    icon: Gauge,
    title: 'Hiệu năng là mặc định',
    description:
      'Tối ưu truy vấn, cache dữ liệu và giảm tải render để trang luôn phản hồi trong tích tắc.',
  },
  {
    icon: ShieldCheck,
    title: 'Sản phẩm chạy được thật',
    description:
      'Mỗi dự án đều được kiểm thử trên thiết bị thật, xử lý trạng thái lỗi và trường hợp biên.',
  },
];

export default function HomePage() {
  const { data: seo } = useSeo('/');
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: certificates = [] } = useCertificates();
  const { data: techStacks = [], isLoading: techLoading } = useTechStacks();

  const featured = projects.slice(0, 3);

  const stats = [
    { label: 'Dự án đã hoàn thành', value: projects.length },
    { label: 'Chứng chỉ chuyên môn', value: certificates.length },
    { label: 'Công nghệ sử dụng', value: techStacks.length },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[120px]"
          aria-hidden
        />
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Nhận dự án chọn lọc
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {seo?.h1Override?.trim() || (
                <>
                  Xây dựng sản phẩm web <span className="text-gradient">chỉn chu từ gốc</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {seo?.description?.trim() ||
                'Tôi là Nguyễn Trọng Nghĩa — Tech Lead tại Rencity. Bên cạnh công việc chính, tôi nhận một số dự án trọn gói từ API, cơ sở dữ liệu đến giao diện, ưu tiên hiệu năng và trải nghiệm.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Xem dự án
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium transition-colors hover:bg-muted"
              >
                Liên hệ hợp tác
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums md:text-3xl">
                    {stat.value > 0 ? `${stat.value}+` : '—'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-muted shadow-lift">
              <SmartImage
                src={SITE.portrait}
                alt={`Ảnh chân dung ${SITE.name}`}
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-lift backdrop-blur sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Rocket className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{SITE.role}</p>
                <p className="text-xs text-muted-foreground">{SITE.location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DẢI CÔNG NGHỆ - ẩn hẳn nếu chưa có dữ liệu để không để lại khoảng trống */}
      {techLoading || techStacks.length > 0 ? (
        <section className="border-y border-border bg-surface py-10">
          <div className="container-page px-5 sm:px-8">
            <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Công nghệ tôi làm việc hằng ngày
            </p>
          </div>
          <TechMarquee items={techStacks} isLoading={techLoading} />
        </section>
      ) : null}

      {/* GIỚI THIỆU */}
      <section id="about" className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Giới thiệu"
              title="Một developer làm sản phẩm, không chỉ viết code"
              description="Hiện tôi là Tech Lead tại Rencity. Trước đó tôi làm kỹ thuật hạ tầng rồi chuyển sang phát triển phần mềm — nền tảng đó giúp tôi nhìn hệ thống theo hướng vận hành: dễ triển khai, dễ theo dõi và dễ mở rộng."
            />
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <Reveal className="space-y-8">
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Building2, label: 'Vị trí hiện tại', value: 'Tech Lead, Rencity' },
                  { icon: MapPin, label: 'Khu vực', value: SITE.location },
                  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
                  { icon: Github, label: 'GitHub', value: SITE.githubHandle, href: SITE.github },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">{item.label}</dt>
                      <dd className="truncate text-sm font-medium">
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="hover:text-primary"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Lộ trình
                </p>
                <ol className="relative space-y-7 border-l border-border pl-6">
                  {timeline.map((item) => (
                    <li key={item.period} className="relative">
                      <span
                        className={`absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-card ${
                          item.active ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                      <p className="text-xs font-medium text-primary">{item.period}</p>
                      <p className="mt-1 font-medium">{item.role}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal className="space-y-4" delay={80}>
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
                >
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <principle.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              ))}

              <Link
                href="/certificates"
                className="flex items-center justify-between rounded-2xl border border-border bg-foreground p-6 text-background transition-opacity hover:opacity-95"
              >
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <Award className="h-4 w-4" />
                    {certificates.length > 0 ? `${certificates.length} chứng chỉ` : 'Chứng chỉ'} đã
                    đạt được
                  </p>
                  <p className="mt-1 text-sm opacity-70">Học liên tục để theo kịp công nghệ mới</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DỰ ÁN NỔI BẬT */}
      <section className="section border-t border-border bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Dự án"
              title="Một vài sản phẩm gần đây"
              description="Các dự án được chọn lọc, mỗi dự án đều có mô tả bài toán, giải pháp kỹ thuật và bản demo chạy thật."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Xem tất cả dự án
                  <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectsLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-[420px] rounded-2xl" />
                ))
              : featured.map((project, index) => (
                  <Reveal key={project.id} delay={index * 80}>
                    <ProjectCard project={project} priority={index === 0} />
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center shadow-soft sm:px-12">
              <div
                className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-56 w-56 rounded-full bg-primary/20 blur-[100px]"
                aria-hidden
              />
              <span className="eyebrow mx-auto">
                <Sparkles className="h-3.5 w-3.5" />
                Sẵn sàng bắt đầu
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">
                Bạn có ý tưởng, tôi lo phần kỹ thuật
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                Gửi cho tôi vài dòng về dự án. Tôi nhận một số dự án bên cạnh công việc chính, và sẽ
                phản hồi kèm hướng triển khai cùng ước lượng thời gian.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Gửi yêu cầu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <Mail className="h-4 w-4" />
                  {SITE.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
