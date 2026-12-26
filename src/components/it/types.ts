export interface SidebarItem {
  id: string
  label: string
  href?: string
  badge?: string
}

export interface SidebarGroup {
  title?: string
  items: SidebarItem[]
}

export type AccordionIcon = 'chevron' | 'plus'
export type AccordionIconPlacement = 'start' | 'end'

export interface AccordionItem {
  id: string
  summary: string
  content?: string
}
