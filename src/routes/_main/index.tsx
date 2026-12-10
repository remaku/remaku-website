import { createFileRoute } from '@tanstack/react-router'

import { CtaSection } from '@/components/home/cta-section'
import { FeaturesSection } from '@/components/home/features-section'
import { FooterSection } from '@/components/home/footer-section'
import { HeroSection } from '@/components/home/hero-section'
import { IntroSection } from '@/components/home/intro-section'
import { WorkflowSection } from '@/components/home/workflow-section'
import { createJsonLdWebSite } from '@/lib/json-ld'
import { createSeoHead } from '@/lib/seo'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/_main/')({
  component: RouteComponent,
  head: () => {
    const locale = getLocale()
    const description = m.site_description()

    return createSeoHead({
      title: null,
      description,
      pathname: '/',
      locale,
      jsonLd: createJsonLdWebSite({ description, locale }),
    })
  },
})

function RouteComponent() {
  return (
    <div className='mx-auto w-full max-w-(--fd-layout-width) space-y-42 px-4 py-6'>
      <HeroSection />
      <IntroSection />
      <FeaturesSection />
      <WorkflowSection />
      <CtaSection />
      <FooterSection />
    </div>
  )
}
