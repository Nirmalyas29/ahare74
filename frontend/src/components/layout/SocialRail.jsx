import { SITE } from '@/config/site'

/*
 * Facebook and Instagram badges pinned to the middle of the right edge. They show only the icon until
 * hovered or focused, then slide out to show the name. The links are the ones saved in the admin panel
 * under "Contact & footer"; a network with no link saved is simply not shown.
 */
const isWebLink = (url) => /^https?:\/\/\S+$/i.test(url ?? '')

const SVG = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

const NETWORKS = [
  {
    key: 'facebook',
    label: 'Facebook',
    tint: 'bg-[#1877f2]',
    icon: (
      <svg {...SVG}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: 'instagram',
    label: 'Instagram',
    tint: 'bg-[linear-gradient(45deg,#f09433,#dc2743,#bc1888)]',
    icon: (
      <svg {...SVG}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
]

export default function SocialRail() {
  if (!SITE.showSocial) return null
  return (
    <nav aria-label="Social media" className="fixed top-1/2 right-0 z-30 flex -translate-y-1/2 flex-col items-end gap-2">
      {NETWORKS.map((n, i) => {
        const url = SITE.social?.[n.key]
        const live = isWebLink(url)
        const Tag = live ? 'a' : 'button'
        const link = live ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button' }
        return (
          <Tag key={n.key} {...link} aria-label={live ? n.label : `${n.label}, link coming soon`}
            className={`group flex h-10 items-center rounded-l-2xl border-2 border-r-0 border-cocoa px-2.5 text-white shadow-[-3px_3px_0_var(--color-cocoa)] transition-all hover:pr-5 sm:h-12 sm:px-3.5 ${i % 2 ? 'hover:rotate-3' : 'hover:-rotate-3'} ${n.tint}`}>
            <span className="group-hover:animate-wiggle">{n.icon}</span>
            <span className="max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap transition-all duration-300 group-hover:ml-2 group-hover:max-w-40 group-focus-visible:ml-2 group-focus-visible:max-w-40">
              {live ? n.label : `${n.label} soon`}
            </span>
          </Tag>
        )
      })}
    </nav>
  )
}
