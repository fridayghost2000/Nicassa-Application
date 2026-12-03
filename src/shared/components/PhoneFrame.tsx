import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'

interface PhoneFrameProps {
  children: ReactNode
  bottomNav: ReactNode
  scrollRef?: React.RefObject<HTMLDivElement | null>
}

export function PhoneFrame({
  children,
  bottomNav,
  scrollRef,
}: PhoneFrameProps) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#F7F6F3] sm:bg-[#D9D4CD] sm:p-4 md:p-8">
      {/* Realistic iPhone Bezel on sm+ screens, full-bleed native app on mobile */}
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#F7F6F3] sm:h-[min(852px,92dvh)] sm:w-[402px] sm:rounded-[52px] sm:border-[10px] sm:border-[#18181A] sm:shadow-[0_32px_70px_-15px_rgba(0,0,0,0.38),0_0_0_1px_rgba(255,255,255,0.22)_inset]">
        {/* Subtle metallic outer highlight ring on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 hidden rounded-[42px] ring-1 ring-black/5 sm:block"
        />

        {/* iOS Status Bar + Dynamic Island */}
        <StatusBar />

        {/* Scrollable App Viewport */}
        <div
          ref={scrollRef}
          className="scrollbar-hide relative flex-1 overflow-y-auto px-5 pt-4 pb-24 sm:pt-2 sm:pb-28"
        >
          {children}
        </div>

        {/* Floating Bottom Navigation */}
        {bottomNav}
      </div>
    </div>
  )
}
