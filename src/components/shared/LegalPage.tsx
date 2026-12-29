import type { ReactNode } from 'react';
import PageHeading from './PageHeading';

interface LegalPageProps {
  title: string;
  description: string;
  updatedAt: string;
  sections: { title: string; body: ReactNode }[];
}

export default function LegalPage({ title, description, updatedAt, sections }: LegalPageProps) {
  return (
    <>
      <PageHeading title={title}>{description}</PageHeading>
      <div className="container pb-24">
        <div className="max-w-[68ch] space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl">{section.title}</h2>
              <p className="mt-3 leading-[1.8] text-foreground/85">{section.body}</p>
            </section>
          ))}
          <p className="border-t pt-6 text-sm text-muted">Cập nhật lần cuối: {updatedAt}</p>
        </div>
      </div>
    </>
  );
}
