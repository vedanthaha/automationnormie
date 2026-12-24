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
      className={`inline-flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{ height: '32px', width: '210px' }}
    >
      <img
        src="/logo-automation-normie.jpg"
        alt="Automation Normie"
        width={1536}
        height={1152}
        className={`block max-w-none shrink-0 ${
          variant === 'dark' ? 'brand-logo-dark' : 'brand-logo-light'
        }`}
        style={{
          width: '232px',
          height: 'auto',
        }}
      />
    </span>
  );
}
