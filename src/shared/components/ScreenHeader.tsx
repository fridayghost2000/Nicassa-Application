import type { ReactNode } from 'react'
import { ArrowLeft, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScreenHeaderProps {
  title: string
  subtitle: string
  onBack: () => void
  onRightAction?: () => void
  rightLabel?: string
  rightIcon?: ReactNode
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  onRightAction,
  rightLabel = 'More options',
  rightIcon,
}: ScreenHeaderProps) {
  return (
    <header className="flex items-center justify-between pt-1">
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={onBack}
        aria-label="Go back"
        className="size-10 rounded-full border-black/[0.06] bg-white text-foreground shadow-xs hover:bg-white/80"
      >
        <ArrowLeft className="size-4 stroke-[1.75]" />
      </Button>

      <div className="text-center">
        <h1 className="text-[15px] font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-[11px] text-muted-foreground">{subtitle}</p>
      </div>

      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={onRightAction}
        aria-label={rightLabel}
        className="size-10 rounded-full border-black/[0.06] bg-white text-foreground shadow-xs hover:bg-white/80"
      >
        {rightIcon ?? <MoreHorizontal className="size-4 stroke-[1.75]" />}
      </Button>
    </header>
  )
}
