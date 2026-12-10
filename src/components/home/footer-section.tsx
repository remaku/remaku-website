import { Link } from '@tanstack/react-router'

import { Logo } from '@/components/logo'
import { githubUrl } from '@/lib/git'
import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'

const currentYear = new Date().getFullYear()

export function FooterSection() {
  const columns = [
    {
      title: m.home_footer_columns_product(),
      links: [
        { label: m.home_footer_links_download(), href: '/download' },
        { label: m.home_footer_links_features(), href: '/docs/features' },
      ],
    },
    {
      title: m.home_footer_columns_resources(),
      links: [
        { label: m.home_footer_links_docs(), href: '/docs' },
        { label: m.home_footer_links_imageRecognition(), href: '/docs/image-recognition' },
        { label: m.home_footer_links_keyboardShortcuts(), href: '/docs/keyboard-shortcuts' },
      ],
    },
    {
      title: m.home_footer_columns_community(),
      links: [{ label: 'GitHub', href: githubUrl }],
    },
    {
      title: m.home_footer_columns_project(),
      links: [
        { label: m.home_footer_links_sourceCode(), href: githubUrl },
        { label: m.home_footer_links_license(), href: `${githubUrl}/blob/main/LICENSE` },
      ],
    },
  ]

  return (
    <footer className='pb-18 md:pb-24'>
      <div className='space-y-14 border-y py-12 md:space-y-18 md:py-16'>
        <div className='flex flex-col gap-8 md:flex-row md:items-center md:justify-between'>
          <Link to='/' className='inline-flex w-fit items-center gap-4'>
            <Logo className='size-11 rounded-xl' />
            <span className='text-xl font-semibold'>{SITE.name}</span>
          </Link>

          <div className='inline-flex w-fit items-center gap-3'>
            <span className='relative flex size-2.5'>
              <span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-30' />
              <span className='relative inline-flex size-2.5 rounded-full bg-emerald-500' />
            </span>
            {m.home_footer_status()}
          </div>
        </div>

        <nav aria-label={m.home_footer_navigationLabel()} className='grid gap-10 sm:grid-cols-2 lg:grid-cols-4'>
          {columns.map((column) => (
            <div key={column.title} className='space-y-5'>
              <h2 className='font-medium text-fd-muted-foreground'>{column.title}</h2>
              <ul className='space-y-4'>
                {column.links.map((link) => {
                  const isExternal = link.href.startsWith('https://')

                  return (
                    <li key={link.href}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target='_blank'
                          rel='noreferrer'
                          className='transition-colors hover:text-brand'
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className='transition-colors hover:text-brand'>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className='flex flex-col gap-5 pt-10 md:flex-row md:items-center md:justify-between'>
        <p>{m.home_footer_copyright({ year: String(currentYear) })}</p>
        <a href='mailto:hello@remaku.com' className='w-fit transition-colors hover:text-brand'>
          hello@remaku.com
        </a>
      </div>
    </footer>
  )
}
