import { useState } from 'react'
import { SITE } from '@/config/site'

/** A dismissible offer note. Hidden while the admin field is empty. */
export default function OfferSticker({ raised }) {
  const [closed, setClosed] = useState(null)
  if (!SITE.offer || closed === SITE.offer) return null
  return (
    <aside className={`sticker fixed left-3 z-30 flex max-w-[min(16rem,calc(100vw-6.5rem))] -rotate-3 items-start gap-2 rounded-2xl bg-mustard p-3 font-bold ${raised ? 'bottom-24' : 'bottom-4'}`}>
      <p>🎉 {SITE.offer}</p>
      <button type="button" aria-label="Close offer" onClick={() => setClosed(SITE.offer)} className="px-1 text-xl leading-none">×</button>
    </aside>
  )
}
