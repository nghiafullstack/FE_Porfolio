import type { ReactNode } from 'react';

interface AdminHeadingProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function AdminHeading({ title, description, action }: AdminHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl">{title}</h1>
        {description ? <p className="mt-1.5 max-w-[65ch] text-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
