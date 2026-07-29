import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Zap, Package, Building2, Printer } from 'lucide-react';
import SignInForm from '../../components/auth/SignInForm';

export const metadata: Metadata = {
  title: 'Sign In — Printora',
  description:
    'Sign in to your Printora account to access your custom print orders and projects.',
};

const benefits = [
  { Icon: Printer,   text: 'Custom printing solutions for every business' },
  { Icon: Zap,       text: 'Fast delivery with real-time order tracking'   },
  { Icon: Package,   text: 'Premium quality products, guaranteed'          },
  { Icon: Building2, text: 'End-to-end business branding solutions'        },
];

const stats = [
  { value: '240+', label: 'Products' },
  { value: '24 hr', label: 'Proofs' },
  { value: '50K+',  label: 'Customers' },
];

export default function SignInPage() {
  return (
    <div className="flex min-h-screen w-full">

      {/* ──────────────────────────────────────────────────
          LEFT PANEL  ·  40%  ·  blue gradient + marketing
      ────────────────────────────────────────────────── */}
      <aside className="relative hidden overflow-hidden lg:flex lg:w-[40%] lg:flex-col bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#3B82F6]">

        {/* Decorative geometry */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {/* Concentric circles */}
          <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-white/[0.04]" />
          <div className="absolute -top-16 -right-16 h-[360px] w-[360px] rounded-full bg-white/[0.04]" />
          <div className="absolute top-1/2 -left-28 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-white/[0.035]" />
          <div className="absolute -bottom-24 right-12 h-[280px] w-[280px] rounded-full bg-white/[0.04]" />

          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Diagonal light streak */}
          <div className="absolute -top-20 -left-20 h-[600px] w-[2px] rotate-[30deg] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          <div className="absolute top-20 left-32 h-[400px] w-[1px] rotate-[30deg] bg-gradient-to-b from-transparent via-white/8 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-12">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-[13px] font-bold text-white ring-1 ring-white/30 backdrop-blur-sm">
              PR
            </div>
            <span className="text-[20px] font-bold tracking-tight text-white">Printora</span>
          </Link>

          {/* Central block */}
          <div>
            {/* Abstract print illustration */}
            <PrintIllustration />

            <h2 className="mt-8 text-[30px] font-bold leading-[1.18] tracking-tight text-white xl:text-[34px]">
              Print smarter<br />with Printora
            </h2>
            <p className="mt-3 max-w-xs text-[14px] leading-7 text-blue-200">
              Everything your business needs to look professional — from cards to branded apparel.
            </p>

            <ul className="mt-8 space-y-3.5">
              {benefits.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-[14px] text-white/90">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/15">
                    <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 flex-none text-blue-300" />
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats row */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex items-center gap-8">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-[24px] font-bold text-white">{value}</div>
                  <div className="mt-0.5 text-[12px] text-blue-300">{label}</div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[12px] text-blue-300/80">
              Trusted by 50,000+ businesses across India
            </p>
          </div>
        </div>
      </aside>

      {/* ──────────────────────────────────────────────────
          RIGHT PANEL  ·  60%  ·  auth card
      ────────────────────────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-8 lg:w-[60%] lg:px-12">
        <div className="w-full max-w-[460px]">

          {/* Mobile-only logo — hidden on lg where left panel shows */}
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-[13px] font-bold text-white shadow-sm">
              PR
            </div>
            <span className="text-[20px] font-bold tracking-tight text-[#0F172A]">Printora</span>
          </Link>

          {/* Auth card */}
          <div className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(15,23,42,0.08)] sm:p-10">

            {/* Card header */}
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2">
                <div className="hidden h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] text-[11px] font-bold text-white lg:flex">
                  PR
                </div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
                  Printora
                </span>
              </div>
              <h1 className="text-[26px] font-bold tracking-tight text-[#0F172A]">
                Welcome back
              </h1>
              <p className="mt-1 text-[14px] text-[#475569]">
                Sign in to access your account
              </p>
            </div>

            {/* Form (social + divider + fields) */}
            <SignInForm />

            {/* Create account link */}
            <p className="mt-6 text-center text-[13px] text-[#475569]">
              Don&apos;t have an account?{' '}
              <Link
                href="/signup"
                className="font-semibold text-[#2563EB] underline-offset-2 transition hover:text-blue-700 hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>

          {/* Legal */}
          <p className="mt-5 text-center text-[12px] leading-5 text-[#94A3B8]">
            By signing in you agree to our{' '}
            <Link href="/terms" className="underline underline-offset-2 transition hover:text-[#475569]">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="underline underline-offset-2 transition hover:text-[#475569]">
              Privacy Policy
            </Link>
            .
          </p>

        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Inline SVG illustration — stacked print cards
───────────────────────────────────────── */
function PrintIllustration() {
  return (
    <svg
      width="240"
      height="170"
      viewBox="0 0 240 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      role="img"
    >
      {/* Shadow card — furthest back */}
      <rect x="18" y="50" width="158" height="98" rx="12" fill="rgba(255,255,255,0.04)" />

      {/* Back card */}
      <rect
        x="14" y="42" width="158" height="98" rx="11"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.18)" strokeWidth="1"
      />

      {/* Middle card */}
      <rect
        x="26" y="32" width="158" height="98" rx="11"
        fill="rgba(255,255,255,0.12)"
        stroke="rgba(255,255,255,0.22)" strokeWidth="1"
      />

      {/* Front card — main surface */}
      <rect
        x="38" y="20" width="160" height="100" rx="12"
        fill="rgba(255,255,255,0.20)"
        stroke="rgba(255,255,255,0.40)" strokeWidth="1"
      />

      {/* Front card: logo placeholder */}
      <rect x="53" y="36" width="32" height="20" rx="5" fill="rgba(255,255,255,0.35)" />
      <rect x="60" y="41" width="18" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
      <rect x="60" y="48" width="12" height="2.5" rx="1.25" fill="rgba(255,255,255,0.4)" />

      {/* Front card: heading line */}
      <rect x="53" y="65" width="88" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />

      {/* Front card: body lines */}
      <rect x="53" y="76" width="70" height="3.5" rx="1.75" fill="rgba(255,255,255,0.28)" />
      <rect x="53" y="85" width="54" height="3.5" rx="1.75" fill="rgba(255,255,255,0.18)" />

      {/* Front card: colour swatches */}
      <rect x="53" y="98" width="14" height="10" rx="3" fill="rgba(255,255,255,0.6)" />
      <rect x="72" y="98" width="14" height="10" rx="3" fill="rgba(255,255,255,0.38)" />
      <rect x="91" y="98" width="14" height="10" rx="3" fill="rgba(255,255,255,0.22)" />

      {/* Floating badge — top right */}
      <rect
        x="152" y="14" width="68" height="26" rx="9"
        fill="rgba(255,255,255,0.22)"
        stroke="rgba(255,255,255,0.42)" strokeWidth="1"
      />
      <circle cx="165" cy="27" r="5" fill="rgba(255,255,255,0.4)" />
      <rect x="175" y="23" width="32" height="3" rx="1.5" fill="rgba(255,255,255,0.65)" />
      <rect x="175" y="29" width="22" height="2.5" rx="1.25" fill="rgba(255,255,255,0.42)" />

      {/* Checkmark badge — bottom left */}
      <circle
        cx="55" cy="142" r="16"
        fill="rgba(255,255,255,0.18)"
        stroke="rgba(255,255,255,0.38)" strokeWidth="1"
      />
      <path
        d="M48 142 L53 147 L62 136"
        stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Label next to checkmark */}
      <rect x="78" y="137" width="55" height="4.5" rx="2.25" fill="rgba(255,255,255,0.42)" />
      <rect x="78" y="146" width="40" height="3.5" rx="1.75" fill="rgba(255,255,255,0.26)" />

      {/* Top-left sparkle dot */}
      <circle cx="26" cy="24" r="3" fill="rgba(255,255,255,0.22)" />
      <circle cx="12" cy="38" r="2" fill="rgba(255,255,255,0.14)" />

      {/* Bottom-right sparkle dots */}
      <circle cx="210" cy="130" r="4" fill="rgba(255,255,255,0.16)" />
      <circle cx="222" cy="118" r="2.5" fill="rgba(255,255,255,0.10)" />
    </svg>
  );
}
