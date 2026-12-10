import { createFileRoute } from '@tanstack/react-router'

import { docsLlms } from '@/lib/source'
import { deLocalizeUrl, getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/llms-full.txt')({
  server: {
    handlers: {
      GET: async ({ request }) =>
        (await docsLlms.serve(deLocalizeUrl(request.url).pathname, getLocale())) ?? new Response(null, { status: 404 }),
    },
  },
})
