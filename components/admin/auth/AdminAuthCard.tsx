import type React from 'react';
import Image from 'next/image';

/** Shared shell for every /admin/(auth) page — logo, title, subtitle, card. */
export default function AdminAuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div>
      {/* Admin logo */}
      <div className="mb-8 flex items-center justify-center gap-2.5">
        <Image src="/logo/printora-icon.png" alt="" width={512} height={512} className="h-11 w-11 object-contain" />
        <div className="text-left">
          <p className="text-[17px] font-bold leading-tight tracking-tight text-white">Printora</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300">Admin</p>
        </div>
      </div>

      <div className="rounded-[22px] border border-white/10 bg-[#111827] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-9">
        <h1 className="text-[24px] font-bold tracking-tight text-white">{title}</h1>
        <p className="mt-1.5 text-[14px] text-slate-400">{subtitle}</p>

        <div className="mt-7">{children}</div>
      </div>

      {footer && <div className="mt-6 text-center text-[13px] text-slate-400">{footer}</div>}
    </div>
  );
}
