import artwork from '@/assets/brand/cafe-logo.webp'
import { Button, Container, Icon, LogoMark, Photo, WhatsAppButton } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/config/site'
import { HOME } from '@/content/home'

const after = (ms) => ({ animationDelay: `${ms}ms` })

/** The one orchestrated moment: text rises in sequence, then the arch, its outline and the logo medallion. */
export default function Hero() {
  const { eyebrow, title, text, image, primaryCta, secondaryCta, stickers } = HOME.hero
  return (
    <section className="bg-alpona relative overflow-hidden bg-surface">
      <Container className="grid items-center gap-14 py-12 sm:py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-14">
        <div className="max-w-2xl">
          <p lang="bn" className="animate-fade-up eyebrow font-bengali">
            
            {eyebrow}
          </p>
          <h1 className="animate-fade-up mt-5 text-[3.1rem] leading-[0.98] font-extrabold text-primary sm:text-7xl lg:text-8xl" style={after(120)}>
            {title}
          </h1>
          <p className="animate-fade-up mt-7 max-w-lg text-lg text-cocoa-400 sm:text-xl" style={after(240)}>{text}</p>
          <div className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={after(360)}>
            <WhatsAppButton size="lg" className="w-full sm:w-auto">{primaryCta}</WhatsAppButton>
            <Button to={ROUTES.menu} size="lg" variant="outline" className="w-full sm:w-auto">
              {secondaryCta} <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {stickers.map((label, i) => (
              <li key={i} className={`sticker rounded-full px-4 py-1 font-bold ${i % 2 ? 'rotate-3 bg-mustard' : '-rotate-3 bg-white'}`}>{label}</li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up relative mx-auto w-full max-w-sm pr-5 pb-5 sm:max-w-md lg:max-w-lg lg:justify-self-end" style={after(200)}>
          <div aria-hidden="true" className="arch-outline absolute top-5 right-0 bottom-0 left-5" />
          <div className="sticker relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#fbdc9f]">
            {image ? <Photo src={image} alt="" priority /> : <img src={artwork} alt={SITE.name.bn} className="h-full w-full object-contain p-3" />}
          </div>
          {HOME.hero.badge && (
            <div aria-hidden="true" className="absolute -top-6 right-0 z-10 h-28 w-28 sm:h-32 sm:w-32">
              <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                <circle cx="50" cy="50" r="48" fill="#f6b73c" stroke="#4a1812" strokeWidth="2.5" />
                <path id="ring" d="M50 14a36 36 0 1 1-.1 0" fill="none" />
                <text fontSize="11" fontWeight="800" fill="#4a1812"><textPath href="#ring" textLength="220">{HOME.hero.badge}</textPath></text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-3xl">☕</span>
            </div>
          )}
          <LogoMark
            alt="আহারে ৭৪"
            className="absolute -bottom-8 -left-3 h-28 w-28 shadow-lifted ring-4 ring-surface sm:-left-10 sm:h-36 sm:w-36"
          />
        </div>
      </Container>
    </section>
  )
}
