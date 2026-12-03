import { useState } from 'react'
import {
  Bookmark,
  CalendarDays,
  ChevronRight,
  CreditCard,
  Gift,
  HelpCircle,
  Home,
  Mail,
  MapPin,
  PencilRuler,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ScreenHeader } from '@/shared/components/ScreenHeader'
import {
  NICASSA_BUSINESS,
  NICASSA_FAQS,
  NICASSA_MEDIA,
  REMODEL_GOALS,
} from '@/shared/data/nicassaData'
import type { AppTab } from '@/shared/types/navigation.types'

interface AboutContactScreenProps {
  onBack: () => void
  onNavigate: (tab: AppTab) => void
  onOpenSchedule: () => void
}

type ProfileSubView = 'menu' | 'faq' | 'pillars'

interface MenuRowProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  badge?: string
  accent?: boolean
  onClick?: () => void
  href?: string
}

function MenuRow({
  icon: Icon,
  label,
  badge,
  accent,
  onClick,
  href,
}: MenuRowProps) {
  const content = (
    <div className="flex w-full items-center justify-between px-3.5 py-3 text-left transition-colors hover:bg-[#F6F5F2]/60">
      <div className="flex items-center gap-3">
        <span
          className={
            accent
              ? 'flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'
              : 'flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F6F5F2] text-foreground'
          }
        >
          <Icon className="size-4 stroke-[1.75]" />
        </span>
        <span
          className={
            accent
              ? 'text-[13px] font-semibold text-primary'
              : 'text-[13px] font-medium text-foreground'
          }
        >
          {label}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {badge ? (
          <Badge
            variant="secondary"
            className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
          >
            {badge}
          </Badge>
        ) : null}
        <ChevronRight className="size-4 stroke-[1.75] text-muted-foreground/70" />
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className="block w-full">
      {content}
    </button>
  )
}

export function AboutContactScreen({
  onBack,
  onNavigate,
  onOpenSchedule,
}: AboutContactScreenProps) {
  const [subView, setSubView] = useState<ProfileSubView>('menu')

  if (subView === 'faq') {
    return (
      <div className="space-y-4">
        <ScreenHeader
          title="Help & FAQ"
          subtitle={NICASSA_BUSINESS.name}
          onBack={() => setSubView('menu')}
        />

        <Accordion defaultValue={[NICASSA_FAQS[0].id]} className="space-y-2">
          {NICASSA_FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="rounded-[18px] border border-black/[0.06] bg-white px-3.5 shadow-xs"
            >
              <AccordionTrigger className="py-3 text-left text-[12px] font-semibold text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-3 text-[11px] leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    )
  }

  if (subView === 'pillars') {
    return (
      <div className="space-y-4">
        <ScreenHeader
          title="Why Remodel"
          subtitle="Stay vs Sell Solutions"
          onBack={() => setSubView('menu')}
        />

        <div className="space-y-2.5">
          {REMODEL_GOALS.map((goal) => (
            <Card
              key={goal.id}
              className="gap-1.5 rounded-[20px] border-black/[0.06] bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[14px] font-semibold text-foreground">
                  {goal.title}
                </h2>
                <span className="text-[11px] font-medium text-primary">
                  {goal.subtitle}
                </span>
              </div>
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                {goal.description}
              </p>
            </Card>
          ))}

          <Card className="flex-row items-start gap-3 rounded-[20px] border-black/[0.06] bg-white p-4 shadow-xs">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F6F5F2] text-primary">
              <MapPin className="size-4 stroke-[1.75]" />
            </span>
            <div className="space-y-0.5">
              <p className="text-[13px] font-semibold text-foreground">
                Mentor, Ohio Office
              </p>
              <p className="text-[12px] text-muted-foreground">
                {NICASSA_BUSINESS.address}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {NICASSA_BUSINESS.credentials}
              </p>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Centered Profile Header matching 2nd reference */}
      <header className="flex flex-col items-center pt-2 text-center">
        <div className="relative">
          <div className="flex size-20 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white p-2 shadow-sm ring-1 ring-black/[0.06]">
            <img
              src={NICASSA_MEDIA.logo}
              alt={NICASSA_BUSINESS.name}
              className="h-auto w-full object-contain"
            />
          </div>
          <span
            aria-label="Verified Contractor"
            className="absolute right-0.5 bottom-0.5 size-4 rounded-full border-2 border-[#F6F5F2] bg-emerald-500"
          />
        </div>

        <h1 className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
          Nicassa Construction
        </h1>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          {NICASSA_BUSINESS.email}
        </p>
        <p className="text-[12px] text-muted-foreground tabular-nums">
          {NICASSA_BUSINESS.phoneDisplay}
        </p>
      </header>

      {/* Group 1: Projects, Schedule & Services */}
      <Card className="gap-0 overflow-hidden rounded-[20px] border-black/[0.06] bg-white py-0 shadow-xs">
        <MenuRow
          icon={Home}
          label="My Projects"
          onClick={() => onNavigate('projects')}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={CalendarDays}
          label="Site Visits & Schedule"
          onClick={onOpenSchedule}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={Bookmark}
          label="Remodeling Services"
          onClick={() => onNavigate('services')}
        />
      </Card>

      {/* Group 2: Planner & Approach */}
      <Card className="gap-0 overflow-hidden rounded-[20px] border-black/[0.06] bg-white py-0 shadow-xs">
        <MenuRow
          icon={PencilRuler}
          label="Remodel Planner"
          onClick={() => onNavigate('planner')}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={ShieldCheck}
          label="Stay vs Sell Solutions"
          onClick={() => setSubView('pillars')}
        />
      </Card>

      {/* Group 3: Estimates, Referral, Help & Office */}
      <Card className="gap-0 overflow-hidden rounded-[20px] border-black/[0.06] bg-white py-0 shadow-xs">
        <MenuRow
          icon={CreditCard}
          label="Estimates & Quotes"
          badge="Free"
          onClick={onOpenSchedule}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={MapPin}
          label="Mentor, OH Office"
          badge="44060"
          onClick={() => setSubView('pillars')}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={Gift}
          label="Refer a Neighbor"
          badge="Coming Soon"
          onClick={onBack}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={HelpCircle}
          label="Help & FAQ"
          onClick={() => setSubView('faq')}
        />
      </Card>

      {/* Group 4: Direct Contact */}
      <Card className="gap-0 overflow-hidden rounded-[20px] border-black/[0.06] bg-white py-0 shadow-xs">
        <MenuRow
          icon={Phone}
          label={`Call ${NICASSA_BUSINESS.phoneDisplay}`}
          accent
          href={NICASSA_BUSINESS.phoneHref}
        />
        <Separator className="bg-black/[0.05]" />
        <MenuRow
          icon={Mail}
          label="Email Nicassa"
          href={NICASSA_BUSINESS.emailHref}
        />
      </Card>
    </div>
  )
}
