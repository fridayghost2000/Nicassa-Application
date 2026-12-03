import { useMemo, useState } from 'react'
import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import {
  CLIENT_TESTIMONIALS,
  NICASSA_BUSINESS,
  NICASSA_PROJECTS,
  type ServiceCategory,
} from '@/shared/data/nicassaData'
import { ProjectDetailView } from './ProjectDetailView'

interface ProjectsScreenProps {
  selectedProjectId: string | null
  onSelectProject: (id: string | null) => void
  onBack: () => void
  onRequestQuote: () => void
}

const FILTERS: ServiceCategory[] = [
  'All',
  'Kitchen',
  'Bathroom',
  'Basement',
  'Exterior',
]

export function ProjectsScreen({
  selectedProjectId,
  onSelectProject,
  onBack,
  onRequestQuote,
}: ProjectsScreenProps) {
  const [filter, setFilter] = useState<ServiceCategory>('All')

  const activeDetail = useMemo(
    () => NICASSA_PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  )

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return NICASSA_PROJECTS
    return NICASSA_PROJECTS.filter((p) => p.category === filter)
  }, [filter])

  if (activeDetail) {
    return (
      <ProjectDetailView
        project={activeDetail}
        onClose={() => onSelectProject(null)}
        onRequestSimilarQuote={onRequestQuote}
      />
    )
  }

  return (
    <div className="space-y-4">
      <ScreenHeader
        title="Our Projects"
        subtitle="Portfolio & Client Reviews"
        onBack={onBack}
        onRightAction={() => setFilter('All')}
        rightLabel="Reset filter"
      />

      {/* Filter Pills */}
      <div className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5">
        {FILTERS.map((item) => {
          const active = filter === item
          return (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={active ? 'default' : 'secondary'}
              onClick={() => setFilter(item)}
              className={cn(
                'h-8 shrink-0 rounded-full px-4 text-[12px] font-medium shadow-none',
                active
                  ? 'bg-[#111111] text-white hover:bg-[#111111]/90'
                  : 'bg-[#EFECE6] text-[#5B5A56] hover:bg-[#E5E1D9]'
              )}
            >
              {item}
            </Button>
          )
        })}
      </div>

      {/* Project Cards List */}
      <div className="space-y-3">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className="cursor-pointer flex-row items-center gap-3.5 rounded-[22px] border-black/[0.06] bg-white px-3 py-3 text-left shadow-xs transition-transform active:scale-[0.99]"
          >
            <div className="size-[84px] shrink-0 overflow-hidden rounded-[16px]">
              <img
                src={project.afterImage}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <Badge
                variant="secondary"
                className="rounded-md bg-[#EFECE6] px-2 py-0.5 text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
              >
                {project.category}
              </Badge>
              <h2 className="truncate text-[14px] font-semibold text-foreground">
                {project.title}
              </h2>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                Budget:{' '}
                <strong className="font-semibold text-foreground">
                  {project.budgetSpent}
                </strong>{' '}
                / {project.budgetTotal}
              </p>

              <div className="space-y-1">
                <div className="relative h-[3px] w-full rounded-full bg-[#E8E5DE]">
                  <div
                    className="relative h-full rounded-full bg-[#141414]"
                    style={{ width: `${project.progress}%` }}
                  >
                    <span className="absolute top-1/2 right-0 size-2 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-[#141414] bg-white" />
                  </div>
                </div>
                <p className="text-[10px] font-medium text-muted-foreground tabular-nums">
                  {project.progress}% Complete • Tap for Before/After
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Client Testimonials */}
      <section className="space-y-2.5 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[14px] font-semibold text-foreground">
              Client Testimonials
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Rated {NICASSA_BUSINESS.rating}/5 in Northeast Ohio
            </p>
          </div>
          <Badge
            variant="outline"
            className="gap-1 rounded-full border-black/[0.06] bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-xs tabular-nums"
          >
            <Star className="size-3.5 fill-primary text-primary" />
            {NICASSA_BUSINESS.rating}
          </Badge>
        </div>

        <div className="scrollbar-hide -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
          {CLIENT_TESTIMONIALS.map((review) => (
            <Card
              key={review.id}
              className="w-[248px] shrink-0 gap-2 rounded-[20px] border-black/[0.06] bg-white p-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-foreground">
                  {review.author}
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="size-3 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>
              <p className="text-[10px] font-medium text-primary">
                {review.projectType}
              </p>
              <p className="line-clamp-4 text-[11px] leading-relaxed text-muted-foreground">
                &ldquo;{review.quote}&rdquo;
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
