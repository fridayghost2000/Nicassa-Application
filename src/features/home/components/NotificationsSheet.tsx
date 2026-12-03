import { Check, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export interface NotificationItem {
  id: string
  title: string
  message: string
  time: string
  unread: boolean
  target: 'projects' | 'schedule' | 'services'
}

interface NotificationsSheetProps {
  open: boolean
  notifications: NotificationItem[]
  onClose: () => void
  onMarkAllRead: () => void
  onSelect: (item: NotificationItem) => void
}

export function NotificationsSheet({
  open,
  notifications,
  onClose,
  onMarkAllRead,
  onSelect,
}: NotificationsSheetProps) {
  if (!open) return null

  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/30 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Notifications"
        onClick={(e) => e.stopPropagation()}
        className="flex h-[56%] w-full flex-col rounded-t-[28px] bg-white shadow-[0_-12px_40px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.06]"
      >
        {/* Drag Handle */}
        <div className="flex justify-center pt-2.5 pb-1">
          <span
            aria-hidden="true"
            className="h-1 w-10 rounded-full bg-black/15"
          />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between px-5 py-2.5">
          <div className="flex items-center gap-2">
            <h2 className="text-[15px] font-semibold text-foreground">
              Notifications
            </h2>
            {unreadCount > 0 ? (
              <Badge className="rounded-full bg-primary/12 px-2 py-0 text-[11px] font-semibold text-primary tabular-nums">
                {unreadCount}
              </Badge>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            {unreadCount > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onMarkAllRead}
                className="h-8 rounded-full px-2.5 text-[11px] font-medium text-primary hover:bg-primary/10 hover:text-primary focus-visible:ring-0"
              >
                <Check className="size-3.5 stroke-[2]" />
                Mark read
              </Button>
            ) : null}

            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={onClose}
              aria-label="Close notifications"
              className="size-8 rounded-full bg-[#F6F5F2] text-foreground hover:bg-[#EFECE6]"
            >
              <X className="size-4 stroke-[1.75]" />
            </Button>
          </div>
        </div>

        <Separator className="bg-black/[0.06]" />

        {/* Scrollable Notification List */}
        <div className="scrollbar-hide flex-1 divide-y divide-black/[0.05] overflow-y-auto px-2 py-1">
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="flex w-full items-start gap-3 rounded-2xl px-3.5 py-3.5 text-left transition-colors hover:bg-[#F6F5F2]/80"
            >
              <span
                className={
                  item.unread
                    ? 'mt-1.5 size-2 shrink-0 rounded-full bg-primary'
                    : 'mt-1.5 size-2 shrink-0 rounded-full bg-transparent'
                }
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[13px] font-semibold text-foreground">
                    {item.title}
                  </p>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {item.time}
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-muted-foreground">
                  {item.message}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
