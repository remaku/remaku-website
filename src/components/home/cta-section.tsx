import { SiGithub } from '@icons-pack/react-simple-icons'
import { Link } from '@tanstack/react-router'
import { DownloadIcon } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { githubUrl } from '@/lib/git'
import { m } from '@/paraglide/messages'

export function CtaSection() {
  return (
    <section className='flex min-h-48 flex-col items-center justify-center gap-10'>
      <h2 className='text-center text-4xl font-medium'>{m.home_cta_title()}</h2>
      <div className='space-x-4'>
        <Link to='/download' className={cn(buttonVariants({ variant: 'primary' }))}>
          <DownloadIcon className='size-4' />
          {m.home_cta_primaryCta()}
        </Link>
        <Link to={githubUrl} className={cn(buttonVariants({ variant: 'secondary' }))}>
          <SiGithub className='size-4' />
          {m.home_cta_secondaryCta()}
        </Link>
      </div>
    </section>
  )
}
