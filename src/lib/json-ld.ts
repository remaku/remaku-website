import type { ListItem, Organization, SoftwareApplication, TechArticle, WebSite, WithContext } from 'schema-dts'
import type { Locale } from '@/paraglide/runtime'

import { ENV } from '@/env'

import { gitConfig } from './git'
import { getLocalizedUrl } from './seo'
import { SITE } from './site'

const publisher = {
  '@type': 'Organization',
  '@id': new URL('#organization', ENV.SITE_URL).href,
  name: SITE.name,
  url: ENV.SITE_URL,
  logo: new URL('/images/logo.png', ENV.SITE_URL).href,
  sameAs: [`https://github.com/${gitConfig.user}`],
} satisfies Organization

type WebSiteOptions = {
  description: string
  locale: Locale
}

export function createJsonLdWebSite(options: WebSiteOptions): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: ENV.SITE_URL,
    description: options.description,
    inLanguage: options.locale,
    publisher,
  }
}

type SoftwareApplicationOptions = WebSiteOptions & {
  downloadUrl: string
  version?: string
}

export function createJsonLdSoftwareApplication(options: SoftwareApplicationOptions): WithContext<SoftwareApplication> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    description: options.description,
    url: getLocalizedUrl('/download', options.locale),
    operatingSystem: 'Windows',
    applicationCategory: 'UtilitiesApplication',
    offers: { '@type': 'Offer', price: 0 },
    downloadUrl: options.downloadUrl,
    softwareVersion: options.version,
    publisher,
  }
}

type TechArticleOptions = WebSiteOptions & {
  title: string
  pathname: `/${string}`
  publishedAt: string
  updatedAt?: string
  breadcrumbs: Array<{ name: string; pathname: `/${string}` }>
}

export function createJsonLdTechArticle(options: TechArticleOptions): WithContext<TechArticle> {
  const url = getLocalizedUrl(options.pathname, options.locale)

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: options.title,
    description: options.description,
    url,
    inLanguage: options.locale,
    datePublished: options.publishedAt,
    dateModified: options.updatedAt,
    author: { '@type': 'Person', name: SITE.author },
    publisher,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: options.breadcrumbs.map((item, index): ListItem => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: getLocalizedUrl(item.pathname, options.locale),
        })),
      },
    },
  }
}
