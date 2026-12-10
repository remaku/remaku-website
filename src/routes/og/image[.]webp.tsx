import { createFileRoute } from '@tanstack/react-router'
import { ChevronDownIcon, LayersIcon, RepeatIcon } from 'lucide-react'
import { googleFonts } from 'takumi-js/helpers'
import { ImageResponse } from 'takumi-js/response'

import { getAutoCraftingStep } from '@/components/app-mockup/auto-crafting'
import { createStepDescription } from '@/components/app-mockup/describe-step'
import { stepIcons } from '@/components/app-mockup/step-tree'
import { Logo } from '@/components/logo'
import { FALLBACK_FONT_BY_LOCALE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, OG_PRIMARY_COLOR } from '@/lib/og'
import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/og/image.webp')({
  server: {
    handlers: {
      GET: async () => {
        const { default: background } = await import('../../../public/images/remaku-hero-dark.png?inline')
        const locale = getLocale()
        const fallbackFont = FALLBACK_FONT_BY_LOCALE[locale]
        const macro = getAutoCraftingStep()
        const describeStep = createStepDescription()

        return new ImageResponse(
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 50px 0 58px',
              width: '100%',
              height: '100%',
              color: '#faf8f6',
              background: '#121012',
              fontWeight: 500,
            }}
          >
            <img
              src={background}
              alt=''
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                backgroundImage:
                  'linear-gradient(90deg, #121012 5%, transparent 75%), repeating-linear-gradient(90deg, #0006 0px, transparent 11px, #ffd8b21c 13px, #0005 14px)',
              }}
            />
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 36, width: 520 }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  fontSize: 38,
                  letterSpacing: -1.6,
                }}
              >
                <Logo width={64} height={64} />
                {SITE.name}
              </div>
              <div
                style={{
                  marginLeft: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  width: 518,
                  fontSize: 69,
                  lineHeight: 1.05,
                  letterSpacing: -3,
                }}
              >
                <div style={{ color: OG_PRIMARY_COLOR }}>{m.home_og_title()}</div>
                <div>{m.home_og_description()}</div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                width: 536,
                paddingBottom: 2,
                overflow: 'hidden',
                border: '1px solid #706058',
                borderRadius: 16,
                background: 'linear-gradient(145deg, #302e30, #222122 75%)',
                boxShadow: '0 25px 65px #0009',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  height: 64,
                  paddingLeft: 20,
                  borderBottom: '1px solid #ffffff18',
                  fontSize: 22,
                }}
              >
                <LayersIcon size={22} color={OG_PRIMARY_COLOR} />
                {m.home_mockup_macros_autoCrafting()}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  height: 60,
                  paddingLeft: 23,
                  fontSize: 22,
                }}
              >
                <ChevronDownIcon size={16} />
                <RepeatIcon size={24} />
                {describeStep(macro)}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  margin: '0 19px 0 31.5px',
                  paddingLeft: 20,
                }}
              >
                {macro.steps.map((step) => {
                  const Icon = stepIcons[step.type]
                  return (
                    <div
                      key={step.type}
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 14,
                        height: 60,
                        fontSize: 22,
                        paddingLeft: 17,
                        color: '#e5e1de',
                        ...(step.active && {
                          borderLeft: `4px solid ${OG_PRIMARY_COLOR}`,
                          borderRadius: 4,
                          paddingLeft: 13,
                          color: '#fff1e6',
                          background: '#623b2b',
                        }),
                      }}
                    >
                      <Icon size={24} color={step.active ? '#ffac78' : '#bcb7b3'} />
                      {describeStep(step)}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>,
          {
            width: OG_IMAGE_WIDTH,
            height: OG_IMAGE_HEIGHT,
            format: 'webp',
            quality: 94,
            lang: locale,
            fontFamilies: fallbackFont ? ['Geist', fallbackFont] : ['Geist'],
            fonts: fallbackFont ? googleFonts([{ name: fallbackFont, weight: 500 }]) : undefined,
          },
        )
      },
    },
  },
})
