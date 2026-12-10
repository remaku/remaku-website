import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { BookOpenIcon } from 'lucide-react'

import { baseOptions } from '@/lib/layout.shared'
import { nav_documentation } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export function MainLayout({ children }: { children: React.ReactNode }) {
  const locale = getLocale()
  return (
    <HomeLayout
      {...baseOptions(locale)}
      links={[
        {
          text: nav_documentation(),
          url: '/docs',
          icon: <BookOpenIcon />,
        },
      ]}
    >
      {children}
    </HomeLayout>
  )
}
