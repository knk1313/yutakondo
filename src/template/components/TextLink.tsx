import type { AnchorHTMLAttributes } from 'react';

/** Inline link inside supporting copy: muted text, subtle underline that darkens on hover. */
export function TextLink({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`focus-ring rounded-[2px] text-foreground-muted underline decoration-foreground-subtle decoration-1 underline-offset-[0.125em] transition-colors hover:decoration-foreground ${className ?? ''}`}
      {...rest}
    />
  );
}
