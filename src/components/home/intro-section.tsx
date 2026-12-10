import { m } from '@/paraglide/messages'

export function IntroSection() {
  return (
    <section>
      <p className='max-w-5xl text-3xl/tight font-medium sm:text-5xl/tight'>
        {m.home_intro_lead()} <span className='text-brand'>{m.home_intro_emphasis()}</span>
      </p>
    </section>
  )
}
