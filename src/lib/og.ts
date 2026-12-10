import type { Locale } from '@/paraglide/runtime'

export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_PRIMARY_COLOR = '#ff5101'

export const FALLBACK_FONT_BY_LOCALE: Record<Locale, string | null> = {
  en: null,
  'zh-TW': 'Noto Sans TC',
  'zh-CN': 'Noto Sans SC',
}
