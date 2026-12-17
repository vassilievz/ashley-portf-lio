import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface BaseProps {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'action-primary border-transparent bg-blush-500 text-white hover:-translate-y-0.5 hover:bg-blush-600',
  secondary:
    'border-blush-300 bg-white text-ink hover:-translate-y-0.5 hover:bg-blush-50',
  ghost:
    'border-transparent bg-transparent text-ink-soft hover:bg-white/70 hover:text-ink',
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-sm font-semibold transition-[transform,background-color,color] duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500 disabled:pointer-events-none disabled:opacity-60'

export function SketchButton(props: ButtonProps | LinkButtonProps) {
  const { variant = 'primary', className = '', children } = props
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`

  if ('href' in props && props.href) {
    const { variant: _v, className: _c, children: _ch, ...anchorProps } = props
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  const { variant: _v, className: _c, children: _ch, ...buttonProps } = props as ButtonProps
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
