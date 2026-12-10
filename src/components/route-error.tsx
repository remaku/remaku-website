import type { ErrorComponentProps } from '@tanstack/react-router'

import { Link, useRouter } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { m } from '@/paraglide/messages'

export function RouteError(props: ErrorComponentProps) {
  const { error, reset } = props

  const router = useRouter()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-8 px-4'>
      <div className='flex flex-col items-center gap-3 text-center'>
        <h1 ref={headingRef} tabIndex={-1} className='text-4xl font-semibold'>
          {m.error_title()}
        </h1>
        <p className='max-w-md text-fd-muted-foreground'>{m.error_description()}</p>
      </div>
      <div className='flex gap-4'>
        <Button
          type='button'
          onClick={async () => {
            await router.invalidate()
            reset()
          }}
        >
          {m.error_retry()}
        </Button>
        <Link to='/' className={cn(buttonVariants({ variant: 'secondary' }))}>
          {m.notFound_backHome()}
        </Link>
      </div>
      {import.meta.env.DEV && <pre>{error instanceof Error ? error.message : String(error)}</pre>}
    </main>
  )
}
