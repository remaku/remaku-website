import type { SitemapItemLoose } from 'sitemap'

import { Readable } from 'node:stream'

import { createFileRoute } from '@tanstack/react-router'
import { EnumChangefreq, ErrorLevel, SitemapStream, streamToPromise } from 'sitemap'

import { ENV } from '@/env'
import { getLocalizedUrl } from '@/lib/seo'
import { source } from '@/lib/source'
import { locales, localizeUrl } from '@/paraglide/runtime'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const urls: SitemapItemLoose[] = [
          ...locales.flatMap((lang) => [
            {
              url: getLocalizedUrl('/', lang),
              changefreq: EnumChangefreq.MONTHLY,
              priority: 1,
            },
            {
              url: getLocalizedUrl('/download', lang),
              changefreq: EnumChangefreq.MONTHLY,
              priority: 0.8,
            },
            {
              url: getLocalizedUrl('/docs', lang),
              changefreq: EnumChangefreq.MONTHLY,
              priority: 0.8,
            },
          ]),
          ...locales.flatMap((locale) =>
            source.getPages(locale).map((page) => ({
              url: localizeUrl(new URL(page.url, ENV.SITE_URL), { locale }).href,
              lastmod: page.data.publishedAt.toISOString(),
              changefreq: EnumChangefreq.WEEKLY,
              priority: 0.5,
            })),
          ),
        ]

        const stream = new SitemapStream({
          level: ErrorLevel.THROW,
          xmlns: { news: false, video: false, xhtml: false, image: false },
        })

        const xml = await streamToPromise(Readable.from(urls).pipe(stream))

        return new Response(xml.toString(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
