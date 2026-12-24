interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders the supplied Automation Normie wordmark image cleanly cropped
 * to its visual mark so it aligns crisply in headers and footers without
 * excess vertical whitespace.
 */
export function BrandMark({ variant = 'light', className = '' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
      style={{ height: '30px' }}
    >
      <img
        src="/logo-automation-normie.webp"
        alt="Automation Normie"
        width={800}
        height={121}
        decoding="async"
        className={`block h-[26px] w-auto shrink-0 ${
          variant === 'dark' ? 'brand-logo-dark' : 'brand-logo-light'
        }`}
      />
    </span>
  );
}
