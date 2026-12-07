import {
  Bell,
  CalendarDays,
  ScanLine,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SectionDots } from '@/shared/components/SectionDots'
import {
  NICASSA_BUSINESS,
  NICASSA_MEDIA,
  NICASSA_PROJECTS,
  NICASSA_SERVICES,
} from '@/shared/data/nicassaData'
import type { AppTab } from '@/shared/types/navigation.types'

interface HomeScreenProps {
  unreadCount: number
  onOpenNotifications: () => void
  onOpenEstimator: () => void
  onNavigate: (tab: AppTab) => void
  onSelectProject: (projectId: string) => void
  onSelectServiceForPlan: (serviceId: string) => void
  onOpenSchedule: () => void
}

export function HomeScreen({
  unreadCount,
  onOpenNotifications,
  onOpenEstimator,
  onNavigate,
  onSelectProject,
  onSelectServiceForPlan,
  onOpenSchedule,
}: HomeScreenProps) {
  const activeProject = NICASSA_PROJECTS[0]

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <header className="flex items-center justify-between pt-1">
        <img
          src={NICASSA_MEDIA.logo}
          alt={NICASSA_BUSINESS.name}
          className="h-9 w-auto max-w-[128px] shrink-0 object-contain mix-blend-multiply"
        />

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onOpenEstimator}
            aria-label="AI Cost Estimator"
            className="size-10 shrink-0 rounded-full border-black/[0.06] bg-white text-foreground shadow-xs hover:bg-white/80"
          >
            <ScanLine className="size-4 stroke-[1.75]" />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative size-10 shrink-0 rounded-full border-black/[0.06] bg-white text-foreground shadow-xs hover:bg-white/80"
          >
            <Bell className="size-4 stroke-[1.75]" />
            {unreadCount > 0 ? (
              <span className="absolute top-2 right-2.5 size-2 rounded-full bg-primary ring-2 ring-white" />
            ) : null}
          </Button>
        </div>
      </header>

      {/* Hero Headline */}
      <section className="space-y-3.5 pt-1">
        <h1 className="text-[26px] leading-[1.18] tracking-tight">
          <span className="font-semibold text-foreground">Reimagine</span>{' '}
          <span className="font-normal text-[#7A7975]">Your</span>
          <br />
          <span className="font-normal text-[#7A7975]">Dream</span>{' '}
          <span className="font-semibold text-foreground">
            Home With Nicassa
          </span>
        </h1>

        {/* Dual Pill Action Buttons using shadcn Button */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onOpenSchedule}
            className="h-11 rounded-full border-black/[0.06] bg-white text-[13px] font-medium text-foreground shadow-xs hover:bg-white/80"
          >
            <CalendarDays className="size-4 stroke-[1.75] text-foreground/80" />
            <span>Schedule</span>
          </Button>

          <Button
            type="button"
            onClick={() => onNavigate('planner')}
            className="h-11 rounded-full bg-primary text-[13px] font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <Sparkles className="size-4 stroke-[1.75]" />
            <span>Plan Remodel</span>
          </Button>
        </div>
      </section>

      {/* Active Project Card using shadcn Card & Badge */}
      <section className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
            Active Project
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            aria-label="View all projects"
            className="p-1"
          >
            <SectionDots activeCount={2} />
          </button>
        </div>

        <Card
          onClick={() => onSelectProject(activeProject.id)}
          className="cursor-pointer gap-0 rounded-[24px] border-black/[0.06] bg-white p-3 shadow-xs transition-transform active:scale-[0.99]"
        >
          <div className="h-[172px] w-full overflow-hidden rounded-[18px]">
            <img
              src={activeProject.afterImage}
              alt={activeProject.title}
              className="h-full w-full object-cover"
            />
          </div>

          <CardContent className="mt-3 space-y-2.5 px-1 pb-1">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-medium text-foreground">
                {activeProject.title}
              </p>
              <Badge
                variant="secondary"
                className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[11px] font-medium text-foreground tabular-nums"
              >
                {activeProject.progress}%
              </Badge>
            </div>

            <div className="relative flex h-2.5 items-center">
              <div className="h-[3.5px] w-full rounded-full bg-[#E5E3DD]">
                <div
                  className="relative h-full rounded-full bg-[#141414]"
                  style={{ width: `${activeProject.progress}%` }}
                >
                  <span className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-[#141414] bg-white" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[12px] tabular-nums">
              <span className="text-muted-foreground">
                {activeProject.category} Remodel
              </span>
              <span>
                <strong className="font-semibold text-foreground">
                  {activeProject.budgetSpent}
                </strong>
                <span className="text-muted-foreground">
                  /{activeProject.budgetTotal}
                </span>
              </span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trending Services Carousel */}
      <section className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
              Trending Services
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Discover Your Perfect Remodel
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Filter services"
            onClick={() => onNavigate('services')}
            className="size-9 rounded-full border-black/[0.06] bg-white text-foreground shadow-xs hover:bg-white/80"
          >
            <SlidersHorizontal className="size-4 stroke-[1.75]" />
          </Button>
        </div>

        <div className="scrollbar-hide -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
          {NICASSA_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectServiceForPlan(service.id)}
              className="group relative h-[108px] w-[134px] shrink-0 overflow-hidden rounded-[20px] bg-white shadow-xs ring-1 ring-black/[0.06]"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <Badge
                variant="secondary"
                className="absolute top-2.5 left-2.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-medium text-foreground shadow-2xs backdrop-blur-xs"
              >
                {service.shortLabel}
              </Badge>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
