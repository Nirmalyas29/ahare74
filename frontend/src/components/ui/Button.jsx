import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-cocoa font-bold shadow-[3px_3px_0_var(--color-cocoa)] hover:-translate-y-0.5 whitespace-nowrap select-none ' +
  'transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft ' +
  'active:translate-y-0.5 active:shadow-none focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-primary text-cream hover:bg-primary-hover hover:shadow-soft',
  secondary: 'bg-secondary text-cream hover:bg-forest-dark hover:shadow-soft',
  accent: 'bg-accent text-cocoa hover:bg-mustard-dark hover:shadow-soft',
  outline: 'bg-white text-primary hover:bg-primary hover:text-cream',
  ghost: 'border-transparent shadow-none text-ink hover:bg-cream-deep',
  outlineLight: 'text-cream hover:bg-cream hover:text-cocoa',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-[0.95rem]',
  lg: 'h-13 px-8 text-base',
}

/**
 * Renders a router <Link> when `to` is given, an <a> when `href` is given,
 * otherwise a <button>.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
