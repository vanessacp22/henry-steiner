import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'solid' | 'outline';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  /** Optional leading icon (e.g. a Lucide icon). */
  icon?: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps & {
  href: string;
  /** For external links; adds target+rel. */
  external?: boolean;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  'inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 font-mono text-sm font-medium uppercase tracking-[0.14em] transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-offset-4';

const variants: Record<Variant, string> = {
  solid: 'bg-pink text-text-dark hover:bg-pink-muted',
  outline:
    'border border-ivory/40 text-ivory hover:border-pink hover:text-pink',
};

export function Button(props: ButtonProps) {
  const { variant = 'solid', children, icon, className = '' } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const { href, external } = props;
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    return (
      <a href={href} className={classes} {...externalProps}>
        {icon}
        {children}
      </a>
    );
  }

  const { variant: _v, icon: _i, className: _c, children: _ch, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {icon}
      {children}
    </button>
  );
}
