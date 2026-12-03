import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ImagePlus,
  Phone,
  Plus,
  Send,
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import { SectionDots } from '@/shared/components/SectionDots'
import {
  NICASSA_BUSINESS,
  NICASSA_SERVICES,
  REMODEL_GOALS,
} from '@/shared/data/nicassaData'

interface PlannerScreenProps {
  initialServiceId?: string
  onBack: () => void
  onOpenSchedule: (serviceId: string) => void
}

export function PlannerScreen({
  initialServiceId,
  onBack,
  onOpenSchedule,
}: PlannerScreenProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId ?? NICASSA_SERVICES[0].id
  )
  const [selectedGoalId, setSelectedGoalId] = useState<'stay' | 'sell'>('stay')
  const [notes, setNotes] = useState('')
  const [uploadedPhotoName, setUploadedPhotoName] = useState<string | null>(
    null
  )
  const [submitted, setSubmitted] = useState(false)
  const [serviceScrollIndex, setServiceScrollIndex] = useState(0)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const serviceScrollRef = useRef<HTMLDivElement | null>(null)

  function handleServiceScroll() {
    const el = serviceScrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) return
    const ratio = el.scrollLeft / maxScroll
    setServiceScrollIndex(ratio < 0.5 ? 0 : 1)
  }

  function scrollToServiceSection(index: number) {
    const el = serviceScrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    el.scrollTo({
      left: index === 0 ? 0 : maxScroll,
      behavior: 'smooth',
    })
  }

  const selectedService =
    NICASSA_SERVICES.find((s) => s.id === selectedServiceId) ??
    NICASSA_SERVICES[0]
  const selectedGoal =
    REMODEL_GOALS.find((g) => g.id === selectedGoalId) ?? REMODEL_GOALS[0]

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedPhotoName(file.name)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-4">
      <ScreenHeader
        title="Design Your Dream"
        subtitle="Plan your remodel with Nicassa"
        onBack={onBack}
        onRightAction={() => {
          setSubmitted(false)
          setNotes('')
          setUploadedPhotoName(null)
        }}
        rightLabel="Reset form"
      />

      {/* Top 2 Action Cards: Site Visit & Upload Photo */}
      <div className="grid grid-cols-2 gap-3">
        <Card
          onClick={() => onOpenSchedule(selectedServiceId)}
          className="cursor-pointer gap-0 rounded-[22px] border-black/[0.06] bg-white p-3.5 text-left shadow-xs transition-all hover:border-primary/40 active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#F6F5F2] text-foreground">
              <CalendarCheck className="size-4 stroke-[1.75]" />
            </span>
            <ArrowUpRight className="size-4 stroke-[1.75] text-muted-foreground" />
          </div>
          <p className="mt-3 text-[14px] font-semibold text-foreground">
            Site Visit
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
            Schedule free walkthrough
          </p>
        </Card>

        <Card
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'cursor-pointer gap-0 rounded-[22px] bg-white p-3.5 text-left shadow-xs transition-all active:scale-[0.98]',
            uploadedPhotoName
              ? 'border-primary ring-1 ring-primary/30'
              : 'border-black/[0.06]'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex items-center justify-between">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#F6F5F2] text-foreground">
              <ImagePlus className="size-4 stroke-[1.75]" />
            </span>
            <ArrowUpRight className="size-4 stroke-[1.75] text-muted-foreground" />
          </div>
          <p className="mt-3 text-[14px] font-semibold text-foreground">
            Upload Photo
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-snug text-muted-foreground">
            {uploadedPhotoName ?? 'Use an existing room photo'}
          </p>
        </Card>
      </div>

      {/* Choose a Service (Horizontal Scrollable Row with Dynamic Dots) */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-foreground">
            Choose a Service
          </h2>
          <SectionDots
            total={2}
            activeIndex={serviceScrollIndex}
            onDotClick={scrollToServiceSection}
          />
        </div>

        <div
          ref={serviceScrollRef}
          onScroll={handleServiceScroll}
          className="scrollbar-hide flex snap-x snap-mandatory gap-2.5 overflow-x-auto py-1"
        >
          {NICASSA_SERVICES.map((service) => {
            const active = selectedServiceId === service.id
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedServiceId(service.id)}
                className={cn(
                  'relative h-[104px] w-[calc((100%-20px)/3)] shrink-0 snap-start rounded-[20px] p-[2px] transition-all',
                  active
                    ? 'border-2 border-primary bg-[#F6F5F2]'
                    : 'border border-black/[0.06] bg-white'
                )}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[16px]">
                  <img
                    src={service.image}
                    alt={service.shortLabel}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={cn(
                      'absolute inset-x-1.5 bottom-1.5 rounded-full py-1 text-center text-[11px] font-semibold backdrop-blur-xs',
                      active
                        ? 'bg-primary text-white'
                        : 'bg-white/92 text-foreground'
                    )}
                  >
                    {service.shortLabel}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Choose Your Goal (Remodel to Stay vs Remodel to Sell) */}
      <section className="space-y-2">
        <h2 className="text-[14px] font-semibold text-foreground">
          Choose Your Goal
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {REMODEL_GOALS.map((goal) => {
            const active = selectedGoalId === goal.id
            return (
              <Card
                key={goal.id}
                onClick={() => setSelectedGoalId(goal.id)}
                className={cn(
                  'cursor-pointer gap-0 rounded-[20px] bg-white p-3 text-left shadow-xs transition-all',
                  active
                    ? 'border-2 border-primary'
                    : 'border border-black/[0.06]'
                )}
              >
                <p className="text-[12px] font-semibold text-foreground">
                  {goal.title}
                </p>
                <p className="mb-2.5 text-[10px] text-muted-foreground">
                  {goal.subtitle}
                </p>
                <div className="flex items-center gap-1.5">
                  {goal.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="size-6 rounded-full ring-1 ring-black/5"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Quote Prompt Card using shadcn Card & Textarea */}
      {submitted ? (
        <Card className="space-y-3 rounded-[22px] border-primary/40 bg-white p-4 shadow-xs">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 stroke-[1.75] text-primary" />
            <div className="space-y-1">
              <p className="text-[14px] font-semibold text-foreground">
                Project Brief Ready
              </p>
              <p className="text-[12px] text-muted-foreground">
                <strong>{selectedService.title}</strong> • {selectedGoal.title}
                {uploadedPhotoName ? ` • Photo: ${uploadedPhotoName}` : ''}
              </p>
              {notes ? (
                <p className="rounded-xl bg-[#F6F5F2] p-2.5 text-[12px] text-foreground">
                  &ldquo;{notes}&rdquo;
                </p>
              ) : null}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={NICASSA_BUSINESS.phoneHref}
              className={cn(
                buttonVariants(),
                'h-10 rounded-full bg-primary text-[12px] font-semibold text-white hover:bg-primary/90'
              )}
            >
              <Phone className="size-3.5 stroke-[1.75]" />
              {NICASSA_BUSINESS.phoneDisplay}
            </a>
            <a
              href={`${NICASSA_BUSINESS.emailHref}?subject=${encodeURIComponent(
                `Free Quote: ${selectedService.title} (${selectedGoal.title})`
              )}&body=${encodeURIComponent(
                notes || 'Please contact me for a free estimate.'
              )}`}
              className={cn(
                buttonVariants(),
                'h-10 rounded-full bg-[#111111] text-[12px] font-semibold text-white hover:bg-[#111111]/90'
              )}
            >
              Email Quote
            </a>
          </div>
          <div className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#EFECE6] text-[12px] font-semibold text-foreground">
            <CheckCircle2 className="size-3.5 stroke-[1.75] text-primary" />
            Submitted
          </div>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <Card className="rounded-[22px] border-primary/25 bg-white p-3.5 shadow-xs">
            <div className="space-y-2">
              <Textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={`Describe your ${selectedService.shortLabel.toLowerCase()} project to AI`}
                className="min-h-0 resize-none border-0 bg-transparent p-0 text-[13px] shadow-none focus-visible:ring-0"
              />

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label="Attach room photo"
                    onClick={() => fileInputRef.current?.click()}
                    className="size-8 rounded-full bg-[#F6F5F2] text-foreground hover:bg-[#EFECE6]"
                  >
                    <Plus className="size-4 stroke-[1.75]" />
                  </Button>
                  <a
                    href={NICASSA_BUSINESS.phoneHref}
                    aria-label="Call Nicassa"
                    className={cn(
                      buttonVariants({ variant: 'secondary', size: 'icon' }),
                      'size-8 rounded-full bg-[#F6F5F2] text-foreground hover:bg-[#EFECE6]'
                    )}
                  >
                    <Phone className="size-3.5 stroke-[1.75]" />
                  </a>
                </div>

                <Button
                  type="submit"
                  size="icon"
                  aria-label="Send project plan"
                  className="size-9 rounded-full bg-primary text-white shadow-sm hover:bg-primary/90"
                >
                  <Send className="size-4 stroke-[1.75]" />
                </Button>
              </div>
            </div>
          </Card>

          <Button
            type="submit"
            className="h-11 w-full rounded-full bg-primary text-[13px] font-semibold text-white shadow-sm hover:bg-primary/90"
          >
            Submit Project Plan
          </Button>
        </form>
      )}
    </div>
  )
}
