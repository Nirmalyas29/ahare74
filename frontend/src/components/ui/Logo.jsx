import { Link } from 'react-router-dom'
import badge from '@/assets/brand/cafe-mark.webp'
import { SITE } from '@/config/site'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

/** The আহারে ৭৪ red mug as a circular badge (the artwork's own parchment colour fills the circle). */
export function LogoMark({ className, alt = '' }) {
  return (
    <span className={cn('inline-flex h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#f8e8ce] ring-1 ring-mustard/60', className)}>
      <img src={badge} alt={alt} width="512" height="512" className="h-full w-full scale-95 object-cover" />
    </span>
  )
}

/** Mark + bilingual wordmark, linking home. Use `tone="light"` on dark backgrounds. */
export default function Logo({ tone = 'dark', className, onClick }) {
  return (
    <Link
      to={ROUTES.home}
      onClick={onClick}
      aria-label={`${SITE.name.en} — home`}
      className={cn('inline-flex items-center gap-3', className)}
    >
      <LogoMark />
      <span lang="bn" className={cn('font-bengali text-2xl leading-none font-extrabold', tone === 'light' ? 'text-cream' : 'text-primary')}>
        {SITE.name.bn}
      </span>
    </Link>
  )
}
