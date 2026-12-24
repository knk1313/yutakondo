import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export const buttonVariants = ['primary', 'secondary'] as const;
export const buttonSizes = ['lg', 'md', 'sm'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];
export type ButtonSize = (typeof buttonSizes)[number];

type OwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Leading icon. With no children the button renders as a round icon button and needs `aria-label`. */
  icon?: ReactNode;
  children?: ReactNode;
};

type AsButton = OwnProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = OwnProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type ButtonProps = AsButton | AsLink;

const base =
  'focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill whitespace-nowrap transition-colors duration-150 ease-standard';

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-foreground text-surface hover:bg-primary-hover',
  secondary: 'bg-surface text-foreground shadow-ring hover:bg-eggshell',
};

/** Measured on the LP: 44px hero/CTA, 36px header, 32px announcement banner. */
const sizeClass: Record<ButtonSize, { text: string; icon: string; square: string }> = {
  lg: { text: 'h-11 gap-2 px-5 text-[16px] leading-6', icon: 'pl-[18px]', square: 'size-11' },
  md: { text: 'h-9 gap-1.5 px-3.5 text-label leading-label', icon: '', square: 'size-9' },
  sm: { text: 'h-8 gap-1.5 px-3 text-[13px] leading-[18px]', icon: '', square: 'size-8' },
};

const iconSize: Record<ButtonSize, string> = {
  lg: '[&>svg]:size-5',
  md: '[&>svg]:size-[18px]',
  sm: '[&>svg]:size-4',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'lg', icon, children, className, ...rest } = props;
  const iconOnly = icon != null && children == null;
  const s = sizeClass[size];
  const classes = [
    base,
    variantClass[variant],
    iconOnly ? s.square : s.text,
    !iconOnly && icon ? s.icon : '',
    iconSize[size],
    className ?? '',
  ].join(' ');

  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
