import type { Step } from '@/components/app-mockup'

import { m } from '@/paraglide/messages'

const VALID_OPERATORS = new Set(['=', '\u2260', '>', '\u2265', '<', '\u2264'])

export function createStepDescription() {
  const buttonLabel = {
    left: m.home_hero_describeStep_button_left(),
    right: m.home_hero_describeStep_button_right(),
    middle: m.home_hero_describeStep_button_middle(),
  }

  return (step: Step): string => {
    switch (step.type) {
      case 'key': {
        return m.home_hero_describeStep_key({ key: step.key })
      }
      case 'delay': {
        return m.home_hero_describeStep_delay({ ms: String(step.ms ?? '') })
      }
      case 'wait_image': {
        return m.home_hero_describeStep_wait_image({ template: step.template })
      }
      case 'hold_key_until_gone': {
        return m.home_hero_describeStep_hold_key_until_gone({ key: step.key, template: step.template })
      }
      case 'text_input': {
        return m.home_hero_describeStep_text_input({ text: step.text })
      }
      case 'wait_number': {
        const operator = step.operator && VALID_OPERATORS.has(step.operator) ? step.operator : '\u2265'
        return m.home_hero_describeStep_wait_number({ operator, value: String(step.value ?? '') })
      }
      case 'if_number': {
        const operator = step.operator && VALID_OPERATORS.has(step.operator) ? step.operator : '='
        return m.home_hero_describeStep_if_number({ operator, value: String(step.value ?? '') })
      }
      case 'repeat_until_number': {
        const operator = step.operator && VALID_OPERATORS.has(step.operator) ? step.operator : '\u2265'
        return m.home_hero_describeStep_repeat_until_number({ operator, value: String(step.value ?? '') })
      }
      case 'repeat': {
        return m.home_hero_describeStep_repeat({ count: String(step.count ?? '') })
      }
      case 'if_image': {
        return m.home_hero_describeStep_if_image({ template: step.template })
      }
      case 'if_any_image': {
        return m.home_hero_describeStep_if_any_image()
      }
      case 'grid_nav': {
        return m.home_hero_describeStep_grid_nav({ rows: String(step.rows ?? '') })
      }
      case 'mouse_click': {
        const button = buttonLabel[step.button ?? 'left']
        if (step.target === 'image') {
          return m.home_hero_describeStep_mouse_click_image({ button, template: step.template ?? '' })
        }
        return m.home_hero_describeStep_mouse_click_coord({
          button,
          x: String(step.x ?? ''),
          y: String(step.y ?? ''),
        })
      }
      case 'mouse_move': {
        if (step.target === 'image') {
          return m.home_hero_describeStep_mouse_move_image({ template: step.template ?? '' })
        }
        return m.home_hero_describeStep_mouse_move_coord({ x: String(step.x ?? ''), y: String(step.y ?? '') })
      }
      case 'mouse_scroll': {
        return m.home_hero_describeStep_mouse_scroll({ clicks: String(step.clicks ?? '') })
      }
    }
  }
}
