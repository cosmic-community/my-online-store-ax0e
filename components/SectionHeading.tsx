import Link from 'next/link';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  linkHref?: string;
  linkLabel?: string;
}

export default function SectionHeading({ title, subtitle, linkHref, linkLabel }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between mb-8 sm:mb-10">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-surface-900">{title}</h2>
        {subtitle && (
          <p className="text-surface-500 mt-1 text-sm sm:text-base">{subtitle}</p>
        )}
      </div>
      {linkHref && linkLabel && (
        <Link
          href={linkHref}
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
        >
          {linkLabel}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}