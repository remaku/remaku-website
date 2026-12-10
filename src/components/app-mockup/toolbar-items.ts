import type { LucideIcon } from 'lucide-react'

import {
  ArrowDownIcon,
  ArrowUpIcon,
  KeyboardIcon,
  PlayIcon,
  PlusIcon,
  Redo2Icon,
  TrashIcon,
  Undo2Icon,
} from 'lucide-react'

import { m } from '@/paraglide/messages'

type ToolbarItem = {
  label: string
  icon?: LucideIcon
  iconOnly?: boolean
  disabled?: boolean
}

export function getToolbarItems(): ToolbarItem[] {
  return [
    { label: m.home_mockup_toolbar_file() },
    { label: m.home_mockup_toolbar_edit() },
    { label: m.home_mockup_toolbar_help() },
    { label: m.home_mockup_toolbar_run(), icon: PlayIcon },
    { label: m.home_mockup_toolbar_record(), icon: KeyboardIcon },
    { label: m.home_mockup_toolbar_add(), icon: PlusIcon },
    { label: m.home_mockup_toolbar_delete(), icon: TrashIcon, iconOnly: true },
    { label: m.home_mockup_toolbar_moveUp(), icon: ArrowUpIcon, iconOnly: true },
    { label: m.home_mockup_toolbar_moveDown(), icon: ArrowDownIcon, iconOnly: true },
    { label: m.home_mockup_toolbar_undo(), icon: Undo2Icon, iconOnly: true },
    { label: m.home_mockup_toolbar_redo(), icon: Redo2Icon, iconOnly: true, disabled: true },
  ]
}
