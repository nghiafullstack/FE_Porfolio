import type { ReactNode } from 'react';

export default function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="container pb-12 pt-32 sm:pb-16 sm:pt-40">
      <h1 className="page-title max-w-[18ch]">{title}</h1>
      {children ? (
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{children}</p>
      ) : null}
    </header>
  );
}
