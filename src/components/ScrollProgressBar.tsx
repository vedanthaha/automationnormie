import { forwardRef } from 'react';

/**
 * Lightweight 2px top scroll progress bar updated directly via ref
 * to avoid :root CSS variable style invalidation on every scroll frame.
 */
export const ScrollProgressBar = forwardRef<HTMLDivElement>(function ScrollProgressBar(
  _props,
  ref
) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        ref={ref}
        className="h-full w-full origin-left bg-ink"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
});
