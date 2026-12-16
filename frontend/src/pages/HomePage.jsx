import { Seo } from '@/components/common'
import { Catering, Hero, Highlights, Order, Story, Weekend } from '@/components/home'
import Spinner from '@/components/home/Spinner'
import { useContentVersion } from '@/lib/content'

export function Component() {
  useContentVersion()
  return (
    <>
      <Seo />
      <Hero />
      <Highlights />
      <Spinner />
      <Weekend />
      <Story />
      <Catering />
      <Order />
    </>
  )
}
