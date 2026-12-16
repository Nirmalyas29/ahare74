import Stepper from '@/components/order/Stepper'
import { Photo } from '@/components/ui'
import { AVAILABILITY } from '@/content/menu'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/menu'
import { openCart } from '@/lib/useCart'

// A coloured dot plus words: the state never depends on colour alone.
const dots = {
  available: 'bg-secondary',
  limited: 'bg-mustard-dark',
  soldOut: 'bg-cocoa-300',
  tbc: 'bg-cocoa-200',
}

/** One dish, with quantity controls tied to the cart. */
export default function MenuCard({ dish, category }) {
  const soldOut = dish.availability === 'soldOut'
  const price = formatPrice(dish.price)

  return (
    <article className="group flex h-full flex-col sticker rounded-card bg-white p-3 transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:-rotate-1 hover:shadow-lifted">
      <div className={cn('img-zoom relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-cocoa', soldOut && 'grayscale')}>
        <Photo src={dish.image} alt={dish.nameEn} motif={category.motif} tone={category.tone} />
        {dish.weekendSpecial && (
          <span className="absolute top-2 left-2 -rotate-6 rounded-full border-2 border-cocoa bg-accent px-3 py-0.5 text-sm font-bold text-cocoa">Weekend special</span>
        )}
        {dish.sample && (
          <span className="absolute right-2 bottom-2 rounded-sm bg-cocoa/75 px-2 py-0.5 text-[0.7rem] tracking-wide text-cream">Sample</span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-1">
        <p className="flex items-center gap-2 text-[0.8rem] text-cocoa-400">
          <span aria-hidden="true" className={cn('h-2 w-2 rounded-full', dots[dish.availability])} />
          {AVAILABILITY[dish.availability]}
        </p>
        <h3 className="mt-3">
          <span lang="bn" className="block font-bengali text-2xl font-extrabold leading-snug text-primary">{dish.nameBn}</span>
          <span className="block font-display text-lg leading-tight font-bold">{dish.nameEn}</span>
        </h3>
        <p className="mt-2 text-[0.95rem] text-cocoa-400">{dish.description}</p>

        <div className="relative z-20 ticket-tear -mx-2 mt-auto flex px-2 items-center justify-between gap-3 pt-3">
          {price ? (
            <p className="-rotate-3 rounded-xl border-2 border-cocoa bg-mustard px-3 font-display text-2xl font-extrabold tabular-nums">{price}</p>
          ) : (
            <p className="text-sm text-cocoa-400 italic">Price to be announced</p>
          )}
          <Stepper id={dish.id} name={dish.nameEn} disabled={soldOut} onAdd={openCart} />
        </div>
      </div>
    </article>
  )
}
