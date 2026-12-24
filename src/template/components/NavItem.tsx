import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type NavItemProps =
  | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; children: ReactNode })
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode });

const outer = 'focus-ring group flex h-9 cursor-pointer items-center rounded-[18px]';
const inner = 'rounded-[18px] px-3 py-2 text-label leading-5 transition-colors group-hover:bg-nav-hover';

/** Top-level header navigation item: a link when given `href`, otherwise a button. */
export function NavItem(props: NavItemProps) {
  const { children, className, ...rest } = props;
  if (typeof rest.href === 'string') {
    return (
      <a className={`${outer} ${className ?? ''}`} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <span className={inner}>{children}</span>
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={`${outer} ${className ?? ''}`} {...buttonRest}>
      <span className={inner}>{children}</span>
    </button>
  );
}
