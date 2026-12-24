import type { ReactNode } from 'react';

type CertItemProps = {
  icon: ReactNode;
  children: ReactNode;
  /** When set, the item renders as a link (the LP's "See all certifications"). */
  href?: string;
};

/** Compact icon + label row used in the privacy and certification list. */
export function CertItem({ icon, children, href }: CertItemProps) {
  const inner = (
    <>
      <span className="flex size-7 shrink-0 items-center justify-center [&>svg]:size-[18px]">{icon}</span>
      <span className="text-label leading-[18px] tracking-label">{children}</span>
    </>
  );
  if (href) {
    return (
      <a href={href} className="focus-ring flex items-center gap-2 rounded-[2px]">
        {inner}
      </a>
    );
  }
  return <span className="flex items-center gap-2">{inner}</span>;
}
