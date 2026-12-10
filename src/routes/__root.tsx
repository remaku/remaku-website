import type { AnyRouteMatch } from '@tanstack/react-router'

import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { i18nProvider } from 'fumadocs-ui/i18n'
import { RootProvider } from 'fumadocs-ui/provider/tanstack'

import { MainLayout } from '@/components/main-layout'
import { NotFound } from '@/components/not-found'
import { ENV } from '@/env'
import { translations } from '@/lib/layout.shared'
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from '@/lib/og'
import { getOgImageUrl, OPEN_GRAPH_LOCALES } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'
import { getLocale, isLocale, setLocale } from '@/paraglide/runtime'
import appCss from '@/styles/index.css?url'

export const Route = createRootRoute({
  head: () => {
    const description = m.site_description()
    const fallbackImage = getOgImageUrl('/', getLocale())

    const scripts: AnyRouteMatch['scripts'] = []

    if (import.meta.env.PROD && ENV.UMAMI_URL && ENV.UMAMI_WEBSITE_ID) {
      const umamiScript = {
        src: `${ENV.UMAMI_URL}/script.js`,
        defer: true,
        'data-website-id': ENV.UMAMI_WEBSITE_ID,
        'data-exclude-search': 'true',
      }

      scripts.push(umamiScript)
    }

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { title: SITE.name },
        { name: 'theme-color', media: '(prefers-color-scheme: light)', content: 'white' },
        { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: 'black' },
        { name: 'author', content: SITE.author },
        { name: 'creator', content: SITE.author },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE.name },
        { property: 'og:locale', content: OPEN_GRAPH_LOCALES[getLocale()] },
        { property: 'og:title', content: SITE.name },
        { property: 'og:description', content: description },
        { property: 'og:image', content: fallbackImage },
        { property: 'og:image:type', content: 'image/webp' },
        { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
        { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
        { name: 'twitter:image', content: fallbackImage },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: SITE.twitterHandle },
        { name: 'twitter:site:id', content: SITE.twitterUserId },
        { name: 'twitter:creator', content: SITE.twitterHandle },
        { name: 'twitter:creator:id', content: SITE.twitterUserId },
        { name: 'twitter:title', content: SITE.name },
        { name: 'twitter:description', content: description },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'author', href: ENV.SITE_URL },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      scripts,
    }
  },
  notFoundComponent: RootNotFound,
  shellComponent: RootDocument,
})

type RootDocumentProps = {
  children: React.ReactNode
}

function RootDocument(props: RootDocumentProps) {
  const { children } = props

  return (
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className='flex min-h-screen flex-col'>
        <RootProvider
          i18n={{
            ...i18nProvider(translations, getLocale()),
            onLocaleChange(locale) {
              if (isLocale(locale)) void setLocale(locale)
            },
          }}
        >
          {children}
          <TanStackDevtools
            config={{ position: 'bottom-right' }}
            plugins={[{ name: 'TanStack Router', render: <TanStackRouterDevtoolsPanel /> }]}
          />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  )
}

function RootNotFound() {
  return (
    <MainLayout>
      <NotFound />
    </MainLayout>
  )
}
