import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { FeatureFlutedGlass } from './feature-fluted-glass'

type FeatureShowcaseProps = {
  image: string
  reverse?: boolean
  children: [ReactNode, ReactNode]
}

export function FeatureShowcase(props: FeatureShowcaseProps) {
  const { image, reverse = false, children } = props
  const [content, visual] = children

  return (
    <article
      className={cn(
        'grid overflow-hidden rounded-2xl border bg-fd-card',
        reverse ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
      )}
    >
      <div className={cn('flex flex-col justify-center gap-6 p-8 sm:p-12', reverse && 'lg:order-2')}>{content}</div>

      <div
        className={cn(
          'relative isolate grid min-w-0 place-items-center overflow-hidden border-t bg-cover bg-center p-5 sm:p-8 lg:border-t-0 lg:p-10',
          reverse ? 'lg:border-r' : 'lg:border-l',
        )}
        style={{ backgroundImage: `url(${image})` }}
      >
        <FeatureFlutedGlass image={image} />
        <div className='relative w-full max-w-2xl'>{visual}</div>
      </div>
    </article>
  )
}
