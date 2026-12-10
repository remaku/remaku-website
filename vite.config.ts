import { paraglideVitePlugin } from '@inlang/paraglide-js'
import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { varlockVitePlugin } from '@varlock/vite-integration'
import viteReact from '@vitejs/plugin-react'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    varlockVitePlugin(),
    fumadocsMdx(),
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/paraglide',
      emitTsDeclarations: true,
      cookieName: 'PARAGLIDE_LOCALE',
      strategy: ['cookie', 'preferredLanguage', 'url', 'baseLocale'],
      routeStrategies: [
        { match: '/og/image.webp', strategy: ['url'] },
        { match: '/og/docs/:path(.*)?', strategy: ['url'] },
        { match: '/llms.txt', strategy: ['url'] },
        { match: '/llms-full.txt', strategy: ['url'] },
        { match: '/docs.md', strategy: ['url'] },
        { match: '/docs/:path(.*)?.md', strategy: ['url'] },
        { match: '/docs/:path(.*)?.txt', strategy: ['url'] },
        { match: '/api/:path(.*)?', exclude: true },
        { match: '/_serverFn/:path(.*)?', exclude: true },
        { match: '/robots.txt', exclude: true },
        { match: '/sitemap.xml', exclude: true },
        {
          match: '/:locale(zh-TW|zh-CN){/:path(.*)}?',
          strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale'],
        },
      ],
      urlPatterns: [
        {
          pattern: '/',
          localized: [
            ['en', '/'],
            ['zh-TW', '/zh-TW'],
            ['zh-CN', '/zh-CN'],
          ],
        },
        {
          pattern: '/:path(.*)?',
          localized: [
            ['zh-TW', '/zh-TW/:path(.*)?'],
            ['zh-CN', '/zh-CN/:path(.*)?'],
            ['en', '/:path(.*)?'],
          ],
        },
      ],
    }),
    devtools(),
    nitro(),
    tailwindcss(),
    tanstackStart(),
    viteReact({ compiler: true }),
  ],
})
