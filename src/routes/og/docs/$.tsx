import { createFileRoute } from '@tanstack/react-router'
import { googleFonts } from 'takumi-js/helpers'
import { ImageResponse } from 'takumi-js/response'

import { Logo } from '@/components/logo'
import { FALLBACK_FONT_BY_LOCALE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, OG_PRIMARY_COLOR } from '@/lib/og'
import { SITE } from '@/lib/site'
import { source } from '@/lib/source'
import { getLocale } from '@/paraglide/runtime'

function descriptionFontSize(text: string) {
  const len = text.length
  if (len <= 30) return '52px'
  if (len <= 60) return '42px'
  return '34px'
}

export const Route = createFileRoute('/og/docs/$')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const locale = getLocale()
        const slugs = (params._splat?.split('/') ?? []).filter(Boolean).slice(0, -1)
        const page = source.getPage(slugs, locale)

        if (!page) return new Response(undefined, { status: 404 })

        const { title, description } = page.data
        const fallbackFont = FALLBACK_FONT_BY_LOCALE[locale]
        const fontFamilies = fallbackFont ? ['Geist', fallbackFont] : ['Geist']

        return new ImageResponse(
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              height: '100%',
              color: 'white',
              padding: '4rem',
              fontFamily: fontFamilies.join(', '),
              backgroundColor: '#0c0c0c',
              borderBottom: `18px solid ${OG_PRIMARY_COLOR}`,
            }}
          >
            <p
              style={{
                fontWeight: 500,
                fontSize: '82px',
                margin: 0,
              }}
            >
              {title}
            </p>
            <p
              style={{
                fontSize: descriptionFontSize(description),
                color: 'rgba(240, 240, 240, 0.8)',
                margin: 0,
                marginTop: '16px',
                paddingBottom: '28px',
                borderBottom: `10px dashed ${OG_PRIMARY_COLOR}`,
              }}
            >
              {description}
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '20px',
                marginTop: 'auto',
                color: OG_PRIMARY_COLOR,
              }}
            >
              <Logo width={80} height={80} />
              <p
                style={{
                  fontSize: '56px',
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                {SITE.name}
              </p>
            </div>
          </div>,
          {
            width: OG_IMAGE_WIDTH,
            height: OG_IMAGE_HEIGHT,
            format: 'webp',
            lossless: true,
            fonts: fallbackFont ? googleFonts([{ name: fallbackFont, weight: '400..500' }]) : undefined,
            fontFamilies,
            lang: locale,
          },
        )
      },
    },
  },
})
