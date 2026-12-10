import { createRouter as createTanStackRouter } from '@tanstack/react-router'

import { NotFound } from '@/components/not-found'
import { RouteError } from '@/components/route-error'

import { deLocalizeUrl, isExcludedByRouteStrategy, localizeUrl } from './paraglide/runtime'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    defaultErrorComponent: RouteError,
    defaultNotFoundComponent: NotFound,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    rewrite: {
      input: ({ url }) => {
        const canonical = deLocalizeUrl(url)

        return isExcludedByRouteStrategy(canonical.href) ? url : canonical
      },
      output: ({ url }) => (isExcludedByRouteStrategy(url.href) ? url : localizeUrl(url)),
    },
  })

  return router
}
