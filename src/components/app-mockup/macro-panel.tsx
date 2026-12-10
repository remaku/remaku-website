import { PlusIcon } from 'lucide-react'

import { m } from '@/paraglide/messages'

import { Button } from './button'
import { Card } from './card'
import { List } from './list'
import { ListItem } from './list-item'

export type Macro = {
  label: string
  active?: boolean
}

type MacroPanelProps = {
  macros: Macro[]
}

export function MacroPanel(props: MacroPanelProps) {
  const { macros } = props

  return (
    <Card className='flex flex-col p-3'>
      <div className='mb-4 flex items-center justify-between gap-3'>
        <p className='text-2xl font-medium'>{m.home_mockup_macros_title()}</p>
        <Button type='button'>
          <PlusIcon className='size-4' />
          <span>{m.home_mockup_macros_add()}</span>
        </Button>
      </div>
      <List className='gap-3'>
        {macros.map((macro) => (
          <ListItem active={macro.active} key={macro.label}>
            {macro.label}
          </ListItem>
        ))}
      </List>
    </Card>
  )
}
