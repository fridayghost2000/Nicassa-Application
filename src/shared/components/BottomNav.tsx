import {
  Compass,
  FolderKanban,
  Home,
  PencilRuler,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { AppTab } from '@/shared/types/navigation.types'

interface BottomNavProps {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
}

const NAV_ITEMS: {
  id: AppTab
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Compass },
  { id: 'planner', label: 'Plan', icon: PencilRuler },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'about', label: 'Profile', icon: User },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center bg-gradient-to-t from-[#F6F5F2] via-[#F6F5F2]/88 to-transparent px-4 pt-5 pb-3">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto grid w-full max-w-[360px] grid-cols-5 items-center rounded-full bg-white p-1.5 shadow-[0_6px_22px_rgba(20,20,20,0.08)] ring-1 ring-black/[0.06]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 rounded-full py-2 transition-colors duration-150 active:scale-95',
                isActive
                  ? 'bg-[#F2F2F0] text-foreground'
                  : 'text-[#4A4946] hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'size-[18px]',
                  isActive
                    ? 'stroke-[2.2] text-primary'
                    : 'stroke-[1.75] text-[#3A3936]'
                )}
              />
              <span
                className={cn(
                  'text-[10.5px] leading-none tracking-tight',
                  isActive ? 'font-semibold text-foreground' : 'font-medium'
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
