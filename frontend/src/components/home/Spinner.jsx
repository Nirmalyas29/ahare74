import { useEffect, useRef, useState } from 'react'
import Stepper from '@/components/order/Stepper'
import { Button, Photo, Section } from '@/components/ui'
import { HOME } from '@/content/home'
import { MENU } from '@/content/menu'
import { formatPrice } from '@/lib/menu'
import { openCart } from '@/lib/useCart'

/** "What should I eat?": shuffles the live menu and lands on one orderable dish. */
export default function Spinner() {
  const { show, title, text, button } = HOME.spinner
  const [dish, setDish] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearInterval(timer.current), [])
  const pool = MENU.dishes.filter((d) => d.availability !== 'soldOut')
  if (!show || !pool.length) return null

  const spin = () => {
    const pick = () => setDish(pool[Math.floor(Math.random() * pool.length)])
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return pick()
    setSpinning(true)
    let n = 0
    timer.current = setInterval(() => {
      pick()
      if (++n > 14) { clearInterval(timer.current); setSpinning(false) }
    }, 90)
  }
  const category = dish && MENU.categories.find((c) => c.id === dish.categoryId)

  return (
    <Section tone="terracotta" className="gingham">
      <div className="sticker mx-auto grid max-w-3xl -rotate-1 items-center gap-6 rounded-[2.5rem] bg-mustard p-6 text-cocoa sm:grid-cols-2 sm:p-10">
        <div>
          <h2 className="text-4xl !text-cocoa sm:text-5xl">{title}</h2>
          <p className="mt-3 text-lg">{text}</p>
          <Button size="lg" className="mt-6 w-full sm:w-auto" onClick={spin} disabled={spinning}>🎲 {button}</Button>
        </div>
        <div aria-live="polite" className="sticker rotate-2 rounded-3xl bg-white p-3 text-center">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
            <Photo src={dish?.image} alt={dish?.nameEn ?? ''} motif={category?.motif} tone={category?.tone} />
          </div>
          {dish ? (
            <>
              <p className="mt-2 font-display text-2xl font-extrabold text-primary">{dish.nameBn}</p>
              <p className="font-bold">{dish.nameEn} {formatPrice(dish.price)}</p>
              {!spinning && <div className="mt-2 flex justify-center"><Stepper id={dish.id} name={dish.nameEn} onAdd={openCart} /></div>}
            </>
          ) : <p className="mt-2 font-display text-3xl">?</p>}
        </div>
      </div>
    </Section>
  )
}
