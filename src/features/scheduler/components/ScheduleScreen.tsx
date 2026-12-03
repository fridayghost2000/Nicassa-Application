import { useMemo, useRef, useState } from 'react'
import {
  Calendar as CalendarIcon,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import { SectionDots } from '@/shared/components/SectionDots'
import { NICASSA_BUSINESS, NICASSA_SERVICES } from '@/shared/data/nicassaData'
import type { DateOption, ScheduledVisit } from '../types/scheduler.types'

interface ScheduleScreenProps {
  initialServiceId?: string
  onBack: () => void
}

const TIME_SLOTS = [
  '9:00 AM',
  '11:00 AM',
  '1:30 PM',
  '3:30 PM',
  '5:00 PM',
] as const

const TODAY_START = (() => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
})()

function buildUpcomingDates(): DateOption[] {
  const result: DateOption[] = []
  const cursor = new Date()

  // Build 6 upcoming non-Sunday dates; the 7th slot is the custom Calendar picker
  while (result.length < 6) {
    cursor.setDate(cursor.getDate() + 1)
    if (cursor.getDay() === 0) continue

    const dayName = cursor.toLocaleDateString('en-US', { weekday: 'short' })
    const dayNumber = cursor.toLocaleDateString('en-US', { day: 'numeric' })
    const month = cursor.toLocaleDateString('en-US', { month: 'short' })
    const fullLabel = cursor.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })

    result.push({
      id: cursor.toISOString().slice(0, 10),
      dayName,
      dayNumber,
      month,
      fullLabel,
    })
  }

  return result
}

export function ScheduleScreen({
  initialServiceId,
  onBack,
}: ScheduleScreenProps) {
  const upcomingDates = useMemo(() => buildUpcomingDates(), [])
  const dateScrollRef = useRef<HTMLDivElement | null>(null)
  const serviceScrollRef = useRef<HTMLDivElement | null>(null)

  const [selectedServiceId, setSelectedServiceId] = useState(
    initialServiceId ?? NICASSA_SERVICES[0].id
  )
  const [selectedDateId, setSelectedDateId] = useState<string>(
    upcomingDates[0].id
  )
  const [customDate, setCustomDate] = useState<Date | undefined>(undefined)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [serviceScrollIndex, setServiceScrollIndex] = useState(0)
  const [dateScrollIndex, setDateScrollIndex] = useState(0)
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1])
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [address, setAddress] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [confirmedVisit, setConfirmedVisit] = useState<ScheduledVisit | null>(
    null
  )

  const selectedService =
    NICASSA_SERVICES.find((s) => s.id === selectedServiceId) ??
    NICASSA_SERVICES[0]

  const activeDateLabel = useMemo(() => {
    if (selectedDateId === 'custom' && customDate) {
      return customDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    }
    return (
      upcomingDates.find((d) => d.id === selectedDateId)?.fullLabel ??
      upcomingDates[0].fullLabel
    )
  }, [selectedDateId, customDate, upcomingDates])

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

  function handleDateScroll() {
    const el = dateScrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) return
    const ratio = el.scrollLeft / maxScroll
    setDateScrollIndex(ratio < 0.5 ? 0 : 1)
  }

  function scrollToDateSection(index: number) {
    const el = dateScrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    el.scrollTo({
      left: index === 0 ? 0 : maxScroll,
      behavior: 'smooth',
    })
  }

  function handleSelectCustomDate(date: Date | undefined) {
    if (!date) return
    setCustomDate(date)
    setSelectedDateId('custom')
    setCalendarOpen(false)
  }

  function handleConfirm(e: React.FormEvent) {
    e.preventDefault()
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and phone number.')
      return
    }

    setFormError(null)
    setConfirmedVisit({
      id: `visit-${Date.now()}`,
      serviceTitle: selectedService.title,
      dateLabel: activeDateLabel,
      timeSlot: selectedTime,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: address.trim() || 'Mentor / Northeast Ohio',
    })
  }

  function handleReset() {
    setConfirmedVisit(null)
    setFormError(null)
    setCustomerName('')
    setCustomerPhone('')
    setAddress('')
    setCustomDate(undefined)
    setSelectedDateId(upcomingDates[0].id)
  }

  return (
    <div className="space-y-4">
      <ScreenHeader
        title="Schedule Visit"
        subtitle="Free Mentor & Lake County Estimate"
        onBack={onBack}
        onRightAction={handleReset}
        rightLabel="Reset schedule"
      />

      {confirmedVisit ? (
        <Card className="space-y-4 rounded-[24px] border-black/[0.06] bg-white p-4 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-5 stroke-[1.75]" />
            </span>
            <div>
              <h2 className="text-[15px] font-semibold text-foreground">
                Consultation Scheduled
              </h2>
              <p className="text-[12px] text-muted-foreground">
                We will confirm your walkthrough with Nicassa shortly.
              </p>
            </div>
          </div>

          <div className="space-y-2 rounded-[18px] bg-[#F6F5F2] p-3.5 text-[12px]">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Service</span>
              <span className="font-semibold text-foreground">
                {confirmedVisit.serviceTitle}
              </span>
            </div>
            <Separator className="bg-black/[0.06]" />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Date &amp; Time</span>
              <span className="font-semibold text-foreground tabular-nums">
                {confirmedVisit.dateLabel} • {confirmedVisit.timeSlot}
              </span>
            </div>
            <Separator className="bg-black/[0.06]" />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Client</span>
              <span className="font-semibold text-foreground">
                {confirmedVisit.customerName}
              </span>
            </div>
            <Separator className="bg-black/[0.06]" />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Location</span>
              <span className="truncate pl-4 font-semibold text-foreground">
                {confirmedVisit.address}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={NICASSA_BUSINESS.phoneHref}
              className={cn(
                buttonVariants(),
                'h-11 rounded-full bg-primary text-[12px] font-semibold text-white hover:bg-primary/90'
              )}
            >
              <Phone className="size-3.5 stroke-[1.75]" />
              Call Now
            </a>
            <a
              href={`${NICASSA_BUSINESS.emailHref}?subject=${encodeURIComponent(
                `Site Visit Request: ${confirmedVisit.serviceTitle} (${confirmedVisit.dateLabel})`
              )}&body=${encodeURIComponent(
                `Name: ${confirmedVisit.customerName}\nPhone: ${confirmedVisit.customerPhone}\nAddress: ${confirmedVisit.address}\nPreferred Slot: ${confirmedVisit.dateLabel} at ${confirmedVisit.timeSlot}`
              )}`}
              className={cn(
                buttonVariants(),
                'h-11 rounded-full bg-[#111111] text-[12px] font-semibold text-white hover:bg-[#111111]/90'
              )}
            >
              <Mail className="size-3.5 stroke-[1.75]" />
              Send Email
            </a>
          </div>

          <Button
            type="button"
            variant="secondary"
            onClick={onBack}
            className="h-10 w-full rounded-full bg-[#EFECE6] text-[12px] font-semibold text-foreground hover:bg-[#E5E1D9]"
          >
            Back to App
          </Button>
        </Card>
      ) : (
        <form onSubmit={handleConfirm} className="space-y-4">
          {/* Step 1: Service Chips */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold text-foreground">
                Select Service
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
              className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5"
            >
              {NICASSA_SERVICES.map((service) => {
                const active = selectedServiceId === service.id
                return (
                  <Button
                    key={service.id}
                    type="button"
                    size="sm"
                    variant={active ? 'default' : 'secondary'}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={cn(
                      'h-8 shrink-0 rounded-full px-4 text-[12px] font-medium shadow-none',
                      active
                        ? 'bg-[#111111] text-white hover:bg-[#111111]/90'
                        : 'bg-[#EFECE6] text-[#5B5A56] hover:bg-[#E5E1D9]'
                    )}
                  >
                    {service.shortLabel}
                  </Button>
                )
              })}
            </div>
          </section>

          {/* Step 2: Date Picker + Custom shadcn Calendar */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-[14px] font-semibold text-foreground">
                <CalendarDays className="size-4 stroke-[1.75] text-primary" />
                Choose Date
              </h2>
              <SectionDots
                total={2}
                activeIndex={dateScrollIndex}
                onDotClick={scrollToDateSection}
              />
            </div>

            <div
              ref={dateScrollRef}
              onScroll={handleDateScroll}
              className="scrollbar-hide -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1"
            >
              {upcomingDates.map((date) => {
                const active = selectedDateId === date.id
                return (
                  <button
                    key={date.id}
                    type="button"
                    onClick={() => setSelectedDateId(date.id)}
                    className={cn(
                      'flex w-[60px] shrink-0 flex-col items-center rounded-[18px] py-2.5 transition-all',
                      active
                        ? 'bg-[#111111] text-white shadow-xs'
                        : 'bg-white text-foreground ring-1 ring-black/[0.06]'
                    )}
                  >
                    <span
                      className={cn(
                        'text-[10px] font-medium',
                        active ? 'text-white/70' : 'text-muted-foreground'
                      )}
                    >
                      {date.dayName}
                    </span>
                    <span className="mt-0.5 text-[16px] font-bold tabular-nums">
                      {date.dayNumber}
                    </span>
                    <span
                      className={cn(
                        'text-[10px]',
                        active ? 'text-white/70' : 'text-muted-foreground'
                      )}
                    >
                      {date.month}
                    </span>
                  </button>
                )
              })}

              {/* 7th Slot: shadcn Calendar Popover for Custom Date */}
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger
                  type="button"
                  aria-label="Pick a custom date"
                  className={cn(
                    'flex w-[60px] shrink-0 flex-col items-center justify-center rounded-[18px] py-2.5 transition-all',
                    selectedDateId === 'custom'
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'bg-white text-foreground ring-1 ring-black/[0.06] hover:bg-white/80'
                  )}
                >
                  {selectedDateId === 'custom' && customDate ? (
                    <>
                      <span className="text-[10px] font-medium text-white/70">
                        {customDate.toLocaleDateString('en-US', {
                          weekday: 'short',
                        })}
                      </span>
                      <span className="mt-0.5 text-[16px] font-bold tabular-nums">
                        {customDate.getDate()}
                      </span>
                      <span className="text-[10px] text-white/70">
                        {customDate.toLocaleDateString('en-US', {
                          month: 'short',
                        })}
                      </span>
                    </>
                  ) : (
                    <>
                      <CalendarIcon className="size-4 stroke-[1.75] text-primary" />
                      <span className="mt-1.5 text-[10px] font-semibold">
                        Pick
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Date
                      </span>
                    </>
                  )}
                </PopoverTrigger>

                <PopoverContent
                  align="end"
                  className="w-auto rounded-[22px] border-black/[0.06] bg-white p-2 shadow-lg"
                >
                  <Calendar
                    mode="single"
                    selected={customDate}
                    onSelect={handleSelectCustomDate}
                    disabled={(date) => date < TODAY_START || date.getDay() === 0}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </section>

          {/* Step 3: Time Slot */}
          <section className="space-y-2">
            <h2 className="flex items-center gap-1.5 text-[14px] font-semibold text-foreground">
              <Clock className="size-4 stroke-[1.75] text-primary" />
              Preferred Time
            </h2>

            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = selectedTime === slot
                return (
                  <Button
                    key={slot}
                    type="button"
                    variant={active ? 'default' : 'outline'}
                    onClick={() => setSelectedTime(slot)}
                    className={cn(
                      'h-9 rounded-full text-[12px] font-medium tabular-nums shadow-none',
                      active
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'border-black/[0.06] bg-white text-foreground hover:bg-white/80'
                    )}
                  >
                    {slot}
                  </Button>
                )
              })}
            </div>
          </section>

          {/* Step 4: Customer Info Card */}
          <Card className="space-y-2.5 rounded-[22px] border-black/[0.06] bg-white p-3.5 shadow-xs">
            <h2 className="text-[13px] font-semibold text-foreground">
              Your Contact Details
            </h2>

            <div className="relative flex items-center">
              <User className="pointer-events-none absolute left-3.5 size-4 stroke-[1.75] text-muted-foreground" />
              <Input
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value)
                  if (formError) setFormError(null)
                }}
                placeholder="Full Name"
                className="h-10 rounded-full border-0 bg-[#F6F5F2] pl-10 text-[13px] shadow-none focus-visible:ring-primary/30"
              />
            </div>

            <div className="relative flex items-center">
              <Phone className="pointer-events-none absolute left-3.5 size-4 stroke-[1.75] text-muted-foreground" />
              <Input
                type="tel"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value)
                  if (formError) setFormError(null)
                }}
                placeholder="Phone Number"
                className="h-10 rounded-full border-0 bg-[#F6F5F2] pl-10 text-[13px] shadow-none focus-visible:ring-primary/30"
              />
            </div>

            <div className="relative flex items-center">
              <MapPin className="pointer-events-none absolute left-3.5 size-4 stroke-[1.75] text-muted-foreground" />
              <Input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="City or Street Address"
                className="h-10 rounded-full border-0 bg-[#F6F5F2] pl-10 text-[13px] shadow-none focus-visible:ring-primary/30"
              />
            </div>

            {formError ? (
              <p className="px-1 text-[12px] font-medium text-destructive">
                {formError}
              </p>
            ) : null}

            <Button
              type="submit"
              className="mt-1 h-11 w-full rounded-full bg-primary text-[13px] font-semibold text-white shadow-sm hover:bg-primary/90"
            >
              Confirm Site Visit
            </Button>
          </Card>
        </form>
      )}
    </div>
  )
}
