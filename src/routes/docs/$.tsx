import { createFileRoute, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useFumadocsLoader } from 'fumadocs-core/source/client'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import { Suspense, use } from 'react'
import * as z from 'zod'

import { getMDXComponents } from '@/components/mdx'
import { gitConfig } from '@/lib/git'
import { locales } from '@/lib/i18n'
import { createJsonLdTechArticle } from '@/lib/json-ld'
import { baseOptions } from '@/lib/layout.shared'
import { createSeoHead } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { docsClient, getPageMarkdownUrl, source } from '@/lib/source'
import { nav_documentation } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

const loader = createServerFn({ method: 'GET' })
  .validator(z.object({ locale: z.enum(locales), slugs: z.array(z.string()) }))
  .handler(async ({ data }) => {
    const page = source.getPage(data.slugs, data.locale)
    if (!page) throw notFound()

    const pathname = page.slugs.length > 0 ? (`/docs/${page.slugs.join('/')}` as const) : '/docs'

    return {
      pathname,
      path: page.path,
      title: page.data.title,
      description: page.data.description,
      publishedAt: page.data.publishedAt,
      updatedAt: page.data.lastModified,
      markdownUrl: getPageMarkdownUrl(page).url,
      full: page.data.full,
      pageTree: await source.serializePageTree(source.getPageTree(data.locale)),
    }
  })

function Content() {
  const { path, markdownUrl, title, description, full } = Route.useLoaderData()
  const page = docsClient.getPage(path)
  if (!page) throw new Error(`Unknown page: ${path}`)

  const { toc } = use(page.load())
  const MDX = page.body

  return (
    <DocsPage toc={toc} full={full}>
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription className='mb-0'>{description}</DocsDescription>
      <div className='flex flex-row items-center gap-2 border-b pb-6'>
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${path}`}
        />
      </div>
      <DocsBody className='[&_img[src^="/images/docs/"]]:rounded-xl'>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  )
}

export const Route = createFileRoute('/docs/$')({
  loader: async ({ params }) => {
    const locale = getLocale()
    const data = await loader({
      data: {
        locale,
        slugs: params._splat?.split('/') ?? [],
      },
    })
    const page = docsClient.getPage(data.path)

    if (!page) throw notFound()

    await page.preload()

    return { ...data, locale }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}

    const { title, description, pathname, locale } = loaderData
    const article = {
      title,
      description,
      pathname,
      locale,
      publishedAt: loaderData.publishedAt.toISOString(),
      updatedAt: loaderData.updatedAt?.toISOString(),
    }
    const breadcrumbs: Array<{ name: string; pathname: `/${string}` }> = [{ name: SITE.name, pathname: '/' }]

    if (pathname !== '/docs') breadcrumbs.push({ name: nav_documentation({}, { locale }), pathname: '/docs' })

    breadcrumbs.push({ name: title, pathname })

    return createSeoHead({
      ...article,
      type: 'article',
      jsonLd: createJsonLdTechArticle({ ...article, breadcrumbs }),
    })
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { locale, pageTree } = useFumadocsLoader(Route.useLoaderData())

  return (
    <DocsLayout tree={pageTree} {...baseOptions(locale)}>
      <Suspense>
        <Content />
      </Suspense>
    </DocsLayout>
  )
}
