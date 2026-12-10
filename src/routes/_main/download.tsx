import type { Locale } from '@/paraglide/runtime'

import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion'
import { DownloadIcon, ExternalLinkIcon, HistoryIcon } from 'lucide-react'

import { PageDescription, PageHeader, PageTitle } from '@/components/page-header'
import { buttonVariants } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/cn'
import { githubUrl } from '@/lib/git'
import { getRemakuReleases, remakuInstallerFileName } from '@/lib/github-releases'
import { createJsonLdSoftwareApplication } from '@/lib/json-ld'
import { createSeoHead } from '@/lib/seo'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

const loadReleases = createServerFn({ method: 'GET' }).handler(getRemakuReleases)

export const Route = createFileRoute('/_main/download')({
  loader: async () => loadReleases(),
  head: ({ loaderData }) => {
    const locale = getLocale()

    return createSeoHead({
      title: m.download_metadata_title(),
      description: m.download_metadata_description(),
      pathname: '/download',
      locale,
      jsonLd:
        loaderData &&
        createJsonLdSoftwareApplication({
          description: m.site_description(),
          locale,
          downloadUrl: loaderData.latest.downloadUrl,
          version: loaderData.unavailable ? undefined : loaderData.latest.version,
        }),
    })
  },
  component: RouteComponent,
})

function RouteComponent() {
  const locale = getLocale()
  const { latest, releases, unavailable } = Route.useLoaderData()
  const olderReleases = releases.slice(1)
  const latestPublishedAt = formatReleaseDate(latest.publishedAt, locale)

  return (
    <main className='mx-auto w-full max-w-(--fd-layout-width) px-4 py-14 md:py-20'>
      <div className='space-y-10'>
        <PageHeader>
          <PageTitle>{m.download_hero_title()}</PageTitle>
          <PageDescription>{m.download_hero_description()}</PageDescription>
        </PageHeader>

        <section className='grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]' aria-labelledby='latest-download'>
          <div className='space-y-8'>
            <div className='space-y-4'>
              <p className='text-sm font-medium text-brand'>{m.download_latest_label()}</p>
              <div className='space-y-3'>
                <h2 id='latest-download' className='text-2xl font-medium md:text-3xl'>
                  {m.download_latest_title({ version: latest.version })}
                </h2>
                {latestPublishedAt ? (
                  <p className='text-fd-muted-foreground'>{m.download_latest_published({ date: latestPublishedAt })}</p>
                ) : null}
              </div>
            </div>

            <div className='flex flex-col gap-3 sm:flex-row'>
              <a href={latest.downloadUrl} className={cn(buttonVariants({ variant: 'primary' }), 'w-full sm:w-fit')}>
                <DownloadIcon className='size-4' />
                {m.download_latest_primaryCta()}
              </a>
              <a
                href={latest.releaseUrl}
                target='_blank'
                rel='noreferrer'
                className={cn(buttonVariants({ variant: 'secondary' }), 'w-full sm:w-fit')}
              >
                <ExternalLinkIcon className='size-4' />
                {m.download_latest_releaseNotes()}
              </a>
            </div>

            {unavailable ? (
              <div className='rounded-lg border border-fd-border bg-fd-muted/30 p-4 text-sm text-fd-muted-foreground'>
                <p className='font-medium text-fd-foreground'>{m.download_fallback_title()}</p>
                <p className='mt-2'>{m.download_fallback_description()}</p>
              </div>
            ) : null}
          </div>

          <dl className='grid content-start gap-5 text-sm'>
            <div className='space-y-1'>
              <dt className='text-fd-muted-foreground'>{m.download_details_platform()}</dt>
              <dd className='font-medium'>{m.download_details_platformValue()}</dd>
            </div>
            <div className='space-y-1'>
              <dt className='text-fd-muted-foreground'>{m.download_details_file()}</dt>
              <dd className='font-medium'>{remakuInstallerFileName}</dd>
            </div>
            <div className='space-y-1'>
              <dt className='text-fd-muted-foreground'>{m.download_details_source()}</dt>
              <dd>
                <a
                  href={githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='font-medium transition-colors hover:text-brand'
                >
                  {m.download_details_sourceValue()}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <Separator />

        <section className='space-y-6' aria-labelledby='older-downloads'>
          <div className='space-y-2'>
            <div className='space-y-2'>
              <div className='flex items-center gap-2 text-brand'>
                <HistoryIcon className='size-4' />
                <p className='text-sm font-medium'>{m.download_versions_eyebrow()}</p>
              </div>
              <h2 id='older-downloads' className='text-2xl font-medium'>
                {m.download_versions_title()}
              </h2>
            </div>
          </div>

          {olderReleases.length > 0 ? (
            <Accordions>
              {olderReleases.map((release) => {
                const publishedAt = formatReleaseDate(release.publishedAt, locale)

                return (
                  <Accordion
                    key={release.version}
                    value={release.version}
                    title={
                      <span className='flex flex-col gap-1 text-left'>
                        <span className='font-medium'>{release.version}</span>
                        {publishedAt ? (
                          <span className='text-sm font-normal text-fd-muted-foreground'>
                            {m.download_versions_published({ date: publishedAt })}
                          </span>
                        ) : null}
                      </span>
                    }
                  >
                    <div className='flex flex-col gap-2 py-2 sm:flex-row'>
                      <a
                        href={release.downloadUrl}
                        className={cn(buttonVariants({ variant: 'secondary' }), 'sm:px-4 sm:py-2')}
                      >
                        <DownloadIcon className='size-4' />
                        {m.download_versions_download()}
                      </a>
                      <a
                        href={release.releaseUrl}
                        target='_blank'
                        rel='noreferrer'
                        className={cn(buttonVariants({ variant: 'secondary' }), 'sm:px-4 sm:py-2')}
                      >
                        <ExternalLinkIcon className='size-4' />
                        {m.download_versions_releaseNotes()}
                      </a>
                    </div>
                  </Accordion>
                )
              })}
            </Accordions>
          ) : (
            <div className='rounded-lg border p-6 text-fd-muted-foreground'>{m.download_versions_empty()}</div>
          )}
        </section>
      </div>
    </main>
  )
}

function formatReleaseDate(value: string, locale: Locale): string {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(date)
}
