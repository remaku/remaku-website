import { Link } from '@tanstack/react-router'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { m } from '@/paraglide/messages'

export function NotFound() {
  return (
    <div className='flex min-h-[calc(100dvh-56px)] flex-col items-center justify-center gap-8 [grid-area:main]'>
      <div className='flex flex-col items-center gap-3 text-center'>
        <h1 className='text-4xl font-semibold'>{m.notFound_title()}</h1>
        <p className='max-w-md text-fd-muted-foreground'>{m.notFound_description()}</p>
      </div>
      <Link to='/' className={cn(buttonVariants({ variant: 'primary' }))}>
        {m.notFound_backHome()}
      </Link>
    </div>
  )
}
