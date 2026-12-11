import { cn } from '@/lib/cn'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

const screenshots = {
  'editor-overview': { width: 1680, height: 1080, alt: m.home_screenshot_editor },
  'add-step': { width: 854, height: 685, alt: m.home_screenshot_addStep },
  'image-recognition': { width: 1160, height: 850, alt: m.home_screenshot_imageRecognition },
  'recording-setup': { width: 1200, height: 680, alt: m.home_screenshot_recorder },
} as const

type AppScreenshotProps = {
  scene: keyof typeof screenshots
  priority?: boolean
  className?: string
}

export function AppScreenshot({ scene, priority = false, className }: AppScreenshotProps) {
  const { width, height, alt } = screenshots[scene]
  const base = `/images/app/${scene}-${getLocale()}`

  return (
    <div className={cn('block overflow-hidden rounded-xl border border-fd-border shadow-2xl', className)}>
      {(['light', 'dark'] as const).map((theme) => (
        <img
          key={theme}
          alt={alt()}
          className={cn('h-auto w-full', theme === 'light' ? 'block dark:hidden' : 'hidden dark:block')}
          decoding='async'
          fetchPriority={priority ? 'high' : undefined}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          src={`${base}-${theme}.webp`}
          width={width}
        />
      ))}
    </div>
  )
}
