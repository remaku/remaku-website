import type { Macro } from '../app-mockup'

import { Link } from '@tanstack/react-router'
import { BookOpenIcon, DownloadIcon } from 'lucide-react'

import { getAutoCraftingStep } from '@/components/app-mockup/auto-crafting'
import { HeroFlutedGlass } from '@/components/home/hero-fluted-glass'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { m } from '@/paraglide/messages'

import { MacroPanel, PropertiesPanel, Shell, StepTree, Toolbar } from '../app-mockup'

export function HeroSection() {
  const macros: Macro[] = [{ label: m.home_mockup_macros_autoCrafting(), active: true }]

  return (
    <section className='relative flex h-[70vh] max-h-225 flex-col gap-12 overflow-hidden rounded-2xl border px-4 md:p-12'>
      <div className='flex flex-col items-center space-y-8 pt-8 text-center sm:items-start sm:text-left'>
        <p className='inline-block rounded-full border border-brand/50 px-3 py-2 text-xs font-medium text-brand'>
          {m.home_hero_eyebrow()}
        </p>
        <h1 className='text-2xl/tight font-medium sm:text-4xl/tight xl:text-5xl'>{m.home_hero_h1()}</h1>
        <div className='space-x-4'>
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

      <Shell
        className='absolute top-80 left-[16%] max-w-200 rounded-xl border-2 sm:top-100 lg:top-88 lg:max-w-280'
        data-testid='app-preview'
      >
        <Toolbar />

        <div className='grid min-h-112 grid-cols-[minmax(13rem,0.9fr)_minmax(22rem,2.15fr)_minmax(15rem,1fr)] gap-1 p-2'>
          <MacroPanel macros={macros} />
          <StepTree steps={[getAutoCraftingStep()]} />
          <PropertiesPanel
            title={m.home_mockup_properties_title()}
            skipLabel={m.home_mockup_properties_skip()}
            noteLabel={m.home_mockup_properties_note()}
            notePlaceholder={m.home_mockup_properties_notePlaceholder()}
            templateLabel={m.home_mockup_properties_template()}
            templateSrc='/images/remaku-app-preview-template.png'
            templateAlt={m.home_mockup_properties_templateAlt()}
            templateName={m.home_mockup_properties_templateName()}
            matchModeLabel={m.home_mockup_properties_matchMode()}
            matchMode={m.home_mockup_properties_matchModeValue()}
            captureScreenLabel={m.home_mockup_properties_captureScreen()}
          />
        </div>

        <div className='px-4 pt-1 pb-3 text-sm'>{m.home_mockup_status()}</div>
      </Shell>
      <HeroFlutedGlass className='absolute inset-0 -z-10 size-full' />
    </section>
  )
}
