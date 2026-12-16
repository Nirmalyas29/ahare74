import { useState } from 'react'
import { cn } from '@/lib/cn'

const tones = {
  clay: 'bg-mustard-200', terracotta: 'bg-terracotta-100', mustard: 'bg-mustard-100', forest: 'bg-forest-100',
}
const ink = { stroke: '#4a1812', strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const steam = <path d="M48 32c-7-7 7-11 0-19M66 32c-7-7 7-11 0-19" fill="none" {...ink} />

/* Sticker drawings taken from the logo: the dotted red mug, a bowl, a plate with a fork. */
const MOTIFS = {
  handi: (
    <>
      {steam}
      <path d="M84 56h6c18 0 18 28-4 28" fill="none" {...ink} strokeWidth="8" />
      <path d="M28 42h58v46q0 14-14 14H42q-14 0-14-14Z" fill="#d2080d" {...ink} />
      <path d="M34 56h46" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 9" />
      <text x="57" y="87" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">৭৪</text>
    </>
  ),
  bowl: (
    <>
      {steam}
      <path d="M18 56h84c0 26-18 44-42 44S18 82 18 56Z" fill="#d2080d" {...ink} />
      <path d="M32 70h56" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 11" />
      <path d="M70 52l34-30M80 54l30-22" {...ink} />
    </>
  ),
  leaf: (
    <>
      <circle cx="66" cy="64" r="38" fill="#fff" {...ink} />
      <circle cx="66" cy="64" r="22" fill="#f6b73c" {...ink} />
      <path d="M16 26v22q0 8 8 8t8-8V26M24 26v78" fill="none" {...ink} />
    </>
  ),
}

/**
 * An image slot. Give it `src` (e.g. '/images/dish.jpg' from frontend/public/images) to show a photo;
 * without `src`, or if the file fails to load, it shows a decorative placeholder so the page never looks broken.
 */
export default function Photo({ src, alt = '', motif = 'handi', tone = 'terracotta', priority = false, className }) {
  // Remember which URL failed, so a corrected URL (e.g. edited in the admin) is tried again.
  const [failed, setFailed] = useState(null)
  if (src && failed !== src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(src)}
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }
  return (
    <div aria-hidden="true" className={cn('gingham relative flex h-full w-full items-center justify-center', tones[tone], className)}>
      <svg viewBox="0 0 120 120" className="w-3/5 max-w-52 -rotate-6 drop-shadow-[4px_4px_0_rgb(74_24_18/25%)]">{MOTIFS[motif]}</svg>
      {import.meta.env.DEV && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-sm bg-cocoa/70 px-3 py-0.5 text-xs whitespace-nowrap text-cream">
          Photo placeholder
        </span>
      )}
    </div>
  )
}
