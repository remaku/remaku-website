import type { Step } from './step-tree'

import { m } from '@/paraglide/messages'

export function getAutoCraftingStep() {
  return {
    type: 'repeat',
    count: 64,
    steps: [
      { type: 'wait_image', template: m.home_mockup_properties_templateName(), active: true },
      { type: 'mouse_click', x: 150, y: 2032 },
      { type: 'delay', ms: 500 },
      { type: 'key', key: 'E' },
    ],
  } satisfies Step
}
