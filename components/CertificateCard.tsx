'use client';

import { useState } from 'react';
import { BadgeCheck, CalendarDays, ExternalLink, Maximize2 } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { CertificateResponse } from '@/type/certificate';
import { formatDate } from '@/lib/utils';

export default function CertificateCard({ certificate }: { certificate: CertificateResponse }) {
  const [open, setOpen] = useState(false);
  const issued = formatDate(certificate.issueDate);

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Xem ảnh chứng chỉ ${certificate.name}`}
          className="relative aspect-[16/11] w-full overflow-hidden bg-muted p-3"
        >
          {/* Chứng chỉ là tài liệu nên hiển thị trọn khung thay vì cắt cúp */}
          <SmartImage
            src={certificate.imageUrl}
            alt={certificate.name}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-4 w-4" />
          </span>
        </button>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="rounded-md bg-accent px-2 py-1 text-accent-foreground">
              {certificate.organization}
            </span>
            {issued ? (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {issued}
              </span>
            ) : null}
          </div>

          <h3 className="text-base font-semibold leading-snug">{certificate.name}</h3>

          <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
              <BadgeCheck className="h-4 w-4" />
              Đã xác minh
            </span>
            {certificate.credentialUrl ? (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Xác thực
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          <DialogTitle className="sr-only">{certificate.name}</DialogTitle>
          <div className="relative aspect-[4/3] w-full bg-muted">
            <SmartImage
              src={certificate.imageUrl}
              alt={certificate.name}
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain"
            />
          </div>
          <div className="space-y-1 border-t border-border p-5">
            <p className="text-sm font-semibold">{certificate.name}</p>
            <p className="text-xs text-muted-foreground">
              {certificate.organization}
              {issued ? ` · Cấp ${issued}` : ''}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
