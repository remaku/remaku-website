import { Link } from '@tanstack/react-router'
import { BookOpenIcon, DownloadIcon } from 'lucide-react'

import { AppScreenshot } from '@/components/home/app-screenshot'
import { HeroFlutedGlass } from '@/components/home/hero-fluted-glass'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { m } from '@/paraglide/messages'

export function HeroSection() {
  return (
    <section className='relative isolate overflow-hidden rounded-2xl border bg-fd-background'>
      <HeroFlutedGlass className='absolute inset-0 -z-10 size-full' />

      <div className='mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 pt-9 sm:items-start sm:px-9 sm:pt-13 lg:px-12'>
        <div className='flex max-w-4xl flex-col items-center gap-5 text-center sm:items-start sm:text-left'>
          <p className='inline-block rounded-full border border-brand/50 bg-fd-background/75 px-3 py-2 text-xs font-medium text-brand'>
            {m.home_hero_eyebrow()}
          </p>
          <h1 className='text-2xl/tight font-medium text-pretty sm:text-4xl/tight xl:text-5xl'>{m.home_hero_h1()}</h1>
          <div className='flex flex-wrap justify-center gap-3 sm:justify-start'>
            <Link to='/download' className={cn(buttonVariants({ variant: 'primary' }))}>
              <DownloadIcon className='size-4' />
              {m.home_hero_primaryCta()}
            </Link>
            <Link to='/docs/$' params={{ _splat: '' }} className={cn(buttonVariants({ variant: 'secondary' }))}>
              <BookOpenIcon className='size-4' />
              {m.home_hero_secondaryCta()}
            </Link>
          </div>
        </div>

        <figure className='w-full max-w-5xl self-center' data-testid='app-preview'>
          <AppScreenshot
            scene='editor-overview'
            priority
            className='rounded-b-none border-b-0 sm:max-h-[clamp(19rem,39vw,33rem)]'
          />
        </figure>
      </div>
    </section>
  )
}
