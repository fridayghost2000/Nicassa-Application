import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'

interface PhoneFrameProps {
  children: ReactNode
  bottomNav: ReactNode
  overlay?: ReactNode
  scrollRef?: React.RefObject<HTMLDivElement | null>
}

export function PhoneFrame({
  children,
  bottomNav,
  overlay,
  scrollRef,
}: PhoneFrameProps) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#F6F5F2] xl:bg-[#D9D4CD] xl:p-8">
      {/* Full-bleed native app on phones & tablets (iPad Mini, iPad Pro 13, Surface Pro 10); centered iPhone frame on large desktops (xl+) */}
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#F6F5F2] xl:h-[min(852px,92dvh)] xl:w-[402px] xl:rounded-[52px] xl:border-[10px] xl:border-[#18181A] xl:shadow-[0_32px_70px_-15px_rgba(0,0,0,0.38),0_0_0_1px_rgba(255,255,255,0.22)_inset]">
        {/* Subtle metallic outer highlight ring on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 hidden rounded-[42px] ring-1 ring-black/5 xl:block"
        />

        {/* iOS Status Bar + Dynamic Island (desktop frame only) */}
        <StatusBar />

        {/* Scrollable App Viewport */}
        <div
          ref={scrollRef}
          className="scrollbar-hide relative flex-1 overflow-y-auto px-5 pt-4 pb-24 md:px-8 xl:px-5 xl:pt-2 xl:pb-28"
        >
          {children}
        </div>

        {/* Floating Bottom Navigation */}
        {bottomNav}

        {/* Full-Width Half-Screen Overlays (e.g. Notifications Sheet) */}
        {overlay}
      </div>
    </div>
  )
}
