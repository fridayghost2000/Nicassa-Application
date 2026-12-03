import { useState } from 'react'
import { ArrowRight, Check, MoveHorizontal, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import type { NicassaProject } from '@/shared/data/nicassaData'

interface ProjectDetailViewProps {
  project: NicassaProject
  onClose: () => void
  onRequestSimilarQuote: () => void
}

export function ProjectDetailView({
  project,
  onClose,
  onRequestSimilarQuote,
}: ProjectDetailViewProps) {
  const [sliderPos, setSliderPos] = useState(50)

  return (
    <div className="space-y-4">
      <ScreenHeader
        title={project.title}
        subtitle={`${project.category} • Nicassa Remodel`}
        onBack={onClose}
        onRightAction={onClose}
        rightLabel="Close detail"
        rightIcon={<X className="size-4 stroke-[1.75]" />}
      />

      {/* Interactive Before / After Comparison Card */}
      <Card className="space-y-3 rounded-[24px] border-black/[0.06] bg-white p-3 shadow-xs">
        <div className="relative h-[200px] w-full overflow-hidden rounded-[18px] select-none">
          <img
            src={project.afterImage}
            alt={`${project.title} after`}
            className="h-full w-full object-cover"
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={project.beforeImage}
              alt={`${project.title} before`}
              className="h-full w-full object-cover brightness-90 contrast-95"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-sm">
              <MoveHorizontal className="size-4 stroke-[1.75]" />
            </div>
          </div>

          <Badge
            variant="secondary"
            className="absolute bottom-2.5 left-2.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs"
          >
            Before
          </Badge>
          <Badge
            variant="secondary"
            className="absolute right-2.5 bottom-2.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs"
          >
            After
          </Badge>

          <Button
            type="button"
            variant="secondary"
            size="icon"
            onClick={onRequestSimilarQuote}
            aria-label="Request similar remodel"
            className="absolute top-2.5 right-2.5 size-8 rounded-full bg-white/92 text-foreground backdrop-blur-xs hover:bg-white"
          >
            <Check className="size-4 stroke-[1.75]" />
          </Button>

          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Compare before and after"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        <div className="px-1">
          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Adjust before and after split"
            className="h-1.5 w-full cursor-pointer accent-[#141414]"
          />
        </div>

        <div className="space-y-1 px-1 pb-1">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-foreground">
              Estimated cost
            </span>
            <span className="text-[16px] font-bold text-foreground tabular-nums">
              {project.estimatedCost}
            </span>
          </div>
          <p className="text-[12px] leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
      </Card>

      {/* Materials Breakdown List */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-foreground">
            Materials &amp; Scope
          </h2>
          <button
            type="button"
            onClick={onRequestSimilarQuote}
            className="flex items-center gap-1 text-[12px] font-medium text-primary hover:underline"
          >
            Quote Similar <ArrowRight className="size-3.5 stroke-[1.75]" />
          </button>
        </div>

        <div className="space-y-2.5">
          {project.materials.map((material) => (
            <Card
              key={material.id}
              className="flex-row items-center gap-3 rounded-[20px] border-black/[0.06] bg-white px-3 py-3 shadow-xs"
            >
              <div className="size-16 shrink-0 overflow-hidden rounded-[14px]">
                <img
                  src={material.image}
                  alt={material.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[13px] font-semibold text-foreground">
                    {material.name}
                  </p>
                  <span className="text-[13px] font-bold text-foreground tabular-nums">
                    {material.cost}
                  </span>
                </div>
                <p className="truncate text-[11px] text-muted-foreground">
                  {material.spec}
                </p>
                <div className="flex items-center justify-between pt-0.5">
                  <Badge
                    variant="secondary"
                    className="rounded-md bg-[#EFECE6] px-2 py-0.5 text-[10px] font-medium text-foreground"
                  >
                    {material.quantity}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    {material.unitCost}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
