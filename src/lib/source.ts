import { llms, loader } from 'fumadocs-core/source'
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import * as z from 'zod'

import { i18n } from './i18n'
import { SITE } from './site'

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    compiler: 'satteri',
    async: true,
    lastModified: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
    schema: pageSchema.extend({
      description: z.string(),
      publishedAt: z.coerce.date(),
    }),
  },
})

export const source = loader({
  baseUrl: SITE.docsRoute,
  i18n,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
})

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  return {
    segments: page.slugs,
    url: `${page.url}.md`,
  }
}

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
})
