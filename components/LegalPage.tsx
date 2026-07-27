import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export interface LegalSection {
  title: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
}

export default function LegalPage({
  eyebrow,
  title,
  description,
  updatedAt,
  sections,
}: LegalPageProps) {
  return (
    <div className="px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Về trang chủ
        </Link>

        <header className="mt-8 border-b border-border pb-10">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{description}</p>
          <p className="mt-6 text-xs text-muted-foreground">Cập nhật lần cuối: {updatedAt}</p>
        </header>

        <div className="mt-12 space-y-10">
          {sections.map((section, index) => (
            <section key={section.title}>
              <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                <span className="text-sm font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 pl-9 text-sm leading-relaxed text-muted-foreground">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
