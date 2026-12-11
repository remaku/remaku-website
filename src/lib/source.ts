import { llms, loader } from 'fumadocs-core/source'
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import * as z from 'zod'

import { isLocale, localizeHref } from '@/paraglide/runtime'

import { i18n } from './i18n'
import { SITE } from './site'

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    compiler: 'satteri',
    async: true,
    lastModified: true,
    satteriOptions: {
      remarkImageOptions: {
        useImport: false,
      },
    },
    postprocess: {
      includeProcessedMarkdown: true,
    },
    schema: pageSchema.extend({
      description: z.string(),
      publishedAt: z.coerce.date(),
    }),
  },
})

export const docsClient = docs.client()

export const source = loader({
  baseUrl: SITE.docsRoute,
  i18n,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
})

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  return {
    segments: page.slugs,
    url: isLocale(page.locale) ? localizeHref(`${page.url}.md`, { locale: page.locale }) : `${page.url}.md`,
  }
}

export const docsLlms = llms(source, {
  renderUrl: ({ url }, { lang }) => (url.startsWith('/') && isLocale(lang) ? localizeHref(url, { locale: lang }) : url),
  renderPage: async (page) => {
    const url = isLocale(page.locale) ? localizeHref(page.url, { locale: page.locale }) : page.url
    return `# ${page.data.title} (${url})

${await page.data.getText('processed')}`
  },
})
