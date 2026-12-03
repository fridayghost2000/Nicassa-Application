import { useMemo, useState } from 'react'
import {
  Bookmark,
  MoreVertical,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import { SectionDots } from '@/shared/components/SectionDots'
import {
  NICASSA_SERVICES,
  type ServiceCategory,
} from '@/shared/data/nicassaData'

interface ExploreServicesScreenProps {
  onBack: () => void
  onPlanService: (serviceId: string) => void
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Kitchen',
  'Bathroom',
  'Basement',
  'Exterior',
]

export function ExploreServicesScreen({
  onBack,
  onPlanService,
}: ExploreServicesScreenProps) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All')
  const [savedIds, setSavedIds] = useState<string[]>(['kitchen-remodeling'])

  const filteredServices = useMemo(() => {
    return NICASSA_SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'All' || service.category === activeCategory
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.tagline.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  const featuredService =
    filteredServices.find((s) => s.featured) ?? filteredServices[0]
  const listServices = filteredServices.filter(
    (s) => s.id !== featuredService?.id
  )

  function toggleSave(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-4">
      <ScreenHeader
        title="Find Your Remodel"
        subtitle="Explore solutions for your home"
        onBack={onBack}
        onRightAction={() => setActiveCategory('All')}
        rightLabel="Reset filters"
      />

      {/* Search Bar using shadcn Input */}
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-4 size-4 stroke-[1.75] text-muted-foreground" />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search rooms and services"
          className="h-11 rounded-full border-black/[0.06] bg-white pr-10 pl-10 text-[13px] shadow-xs focus-visible:ring-primary/30"
        />
        <SlidersHorizontal className="pointer-events-none absolute right-4 size-4 stroke-[1.75] text-muted-foreground" />
      </div>

      {/* Category Filter Pills */}
      <div className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category
          return (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={active ? 'default' : 'secondary'}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'h-8 shrink-0 rounded-full px-4 text-[12px] font-medium shadow-none',
                active
                  ? 'bg-[#111111] text-white hover:bg-[#111111]/90'
                  : 'bg-[#EFECE6] text-[#5B5A56] hover:bg-[#E5E1D9]'
              )}
            >
              {category}
            </Button>
          )
        })}
      </div>

      {/* Featured Service Card */}
      {featuredService ? (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-foreground">
              Featured Service
            </h2>
            <SectionDots activeCount={2} />
          </div>

          <Card className="gap-0 rounded-[24px] border-black/[0.06] bg-white p-3 shadow-xs">
            <div className="relative h-[168px] w-full overflow-hidden rounded-[18px]">
              <img
                src={featuredService.image}
                alt={featuredService.title}
                className="h-full w-full object-cover"
              />
              <Badge
                variant="secondary"
                className="absolute top-2.5 left-2.5 rounded-full bg-white/92 px-3 py-1 text-[10px] font-semibold text-foreground backdrop-blur-xs"
              >
                Nicassa Certified
              </Badge>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                aria-label="Save service"
                onClick={() => toggleSave(featuredService.id)}
                className="absolute top-2.5 right-2.5 size-8 rounded-full bg-white/92 text-foreground backdrop-blur-xs hover:bg-white"
              >
                <Bookmark
                  className={cn(
                    'size-4 stroke-[1.75]',
                    savedIds.includes(featuredService.id) &&
                      'fill-primary text-primary'
                  )}
                />
              </Button>
            </div>

            <CardContent className="mt-3 space-y-2 px-1 pb-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-foreground">
                  {featuredService.title}
                </h3>
                <span className="text-[15px] font-bold text-foreground tabular-nums">
                  {featuredService.startingPrice}
                </span>
              </div>
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                {featuredService.tagline} • {featuredService.timeline}
              </p>
              <Button
                type="button"
                onClick={() => onPlanService(featuredService.id)}
                className="h-10 w-full rounded-full bg-primary text-[12px] font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
              >
                Get Free {featuredService.shortLabel} Quote
              </Button>
            </CardContent>
          </Card>
        </section>
      ) : (
        <Card className="rounded-[22px] border-black/[0.06] bg-white p-6 text-center text-sm text-muted-foreground shadow-xs">
          No services matched &ldquo;{query}&rdquo;
        </Card>
      )}

      {/* All Remodeling Services List */}
      {listServices.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-foreground">
              All Remodeling Services
            </h2>
            <SectionDots activeCount={2} />
          </div>

          <div className="space-y-2.5">
            {listServices.map((service) => {
              const isSaved = savedIds.includes(service.id)
              return (
                <Card
                  key={service.id}
                  className="flex-row items-center gap-3 rounded-[20px] border-black/[0.06] bg-white px-3 py-3 shadow-xs"
                >
                  <div className="size-[80px] shrink-0 overflow-hidden rounded-[14px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <Badge
                      variant="secondary"
                      className="rounded-md bg-[#EFECE6] px-2 py-0.5 text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
                    >
                      {service.category}
                    </Badge>
                    <h3 className="truncate text-[14px] font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {service.tagline}
                    </p>
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-[13px] font-bold text-foreground tabular-nums">
                        {service.startingPrice}+
                      </span>
                      <button
                        type="button"
                        onClick={() => onPlanService(service.id)}
                        className="text-[11px] font-semibold text-primary hover:underline"
                      >
                        Plan →
                      </button>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end justify-between self-stretch py-0.5">
                    <button
                      type="button"
                      aria-label={`Plan ${service.title}`}
                      onClick={() => onPlanService(service.id)}
                      className="p-0.5 text-muted-foreground hover:text-foreground"
                    >
                      <MoreVertical className="size-3.5 stroke-[1.75]" />
                    </button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon"
                      aria-label="Bookmark service"
                      onClick={() => toggleSave(service.id)}
                      className="size-8 rounded-full bg-[#F6F5F2] text-foreground hover:bg-[#EFECE6]"
                    >
                      <Bookmark
                        className={cn(
                          'size-3.5 stroke-[1.75]',
                          isSaved && 'fill-primary text-primary'
                        )}
                      />
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
