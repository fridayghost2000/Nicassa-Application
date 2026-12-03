import { cn } from '@/lib/utils'
import type { AppTab } from '@/shared/types/navigation.types'

interface BottomNavProps {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
}

/**
 * Exact 5-bubble scalloped white shell matching Dribbble Shot #27688689.
 * ViewBox: 332 x 64.
 * Outer circle centers: x = 42, 104, 166, 228, 290 (y = 32, r = 29).
 * Shallow concave bridges connect adjacent bubbles smoothly.
 */
const SCALLOPED_DOCK_PATH = [
  'M 13,32',
  'A 29,29 0 0,1 56.5,6.9',
  'Q 73,11.5 89.5,6.9',
  'A 29,29 0 0,1 118.5,6.9',
  'Q 135,11.5 151.5,6.9',
  'A 29,29 0 0,1 180.5,6.9',
  'Q 197,11.5 213.5,6.9',
  'A 29,29 0 0,1 242.5,6.9',
  'Q 259,11.5 275.5,6.9',
  'A 29,29 0 0,1 319,32',
  'A 29,29 0 0,1 275.5,57.1',
  'Q 259,52.5 242.5,57.1',
  'A 29,29 0 0,1 213.5,57.1',
  'Q 197,52.5 180.5,57.1',
  'A 29,29 0 0,1 151.5,57.1',
  'Q 135,52.5 118.5,57.1',
  'A 29,29 0 0,1 89.5,57.1',
  'Q 73,52.5 56.5,57.1',
  'A 29,29 0 0,1 13,32',
  'Z',
].join(' ')

function HomeNavIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px]" fill="none">
      <path
        d="M4.5 10.6C4.5 9.85 4.85 9.15 5.45 8.7L10.85 4.65C11.53 4.14 12.47 4.14 13.15 4.65L18.55 8.7C19.15 9.15 19.5 9.85 19.5 10.6V17.4C19.5 18.73 18.43 19.8 17.1 19.8H6.9C5.57 19.8 4.5 18.73 4.5 17.4V10.6Z"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 14.5V16.6"
        stroke={active ? '#FFFFFF' : 'currentColor'}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ExploreNavIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px]" fill="none">
      <circle
        cx="12"
        cy="12"
        r="8.2"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M14.7 9.3L13.15 13.15L9.3 14.7L10.85 10.85L14.7 9.3Z"
        fill={active ? '#FFFFFF' : 'none'}
        stroke={active ? '#FFFFFF' : 'currentColor'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SparklesNavIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px]" fill="none">
      <path
        d="M9.6 6.2L10.85 9.85L14.5 11.1L10.85 12.35L9.6 16L8.35 12.35L4.7 11.1L8.35 9.85L9.6 6.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16.8 4.5L17.45 6.35L19.3 7L17.45 7.65L16.8 9.5L16.15 7.65L14.3 7L16.15 6.35L16.8 4.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 14.6L16.75 16.15L18.3 16.7L16.75 17.25L16.2 18.8L15.65 17.25L14.1 16.7L15.65 16.15L16.2 14.6Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProjectsNavIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px]" fill="none">
      <rect
        x="5.2"
        y="7.6"
        width="9.8"
        height="11.2"
        rx="2.6"
        transform="rotate(-14 10.1 13.2)"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="9.2"
        y="5.2"
        width="10.2"
        height="11.6"
        rx="2.6"
        fill={active ? 'currentColor' : '#F3F3F2'}
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M12.2 9.4H16.4M12.2 12.4H14.8"
        stroke={active ? '#FFFFFF' : 'currentColor'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ProfileNavIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px]" fill="none">
      <circle
        cx="12"
        cy="8.3"
        r="3.1"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <ellipse
        cx="12"
        cy="16.4"
        rx="5.4"
        ry="2.9"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  )
}

const NAV_ITEMS: {
  id: AppTab
  label: string
  isCenter?: boolean
}[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'planner', label: 'Plan', isCenter: true },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Contact' },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center bg-gradient-to-t from-[#F6F5F2] via-[#F6F5F2]/85 to-transparent px-3 pt-5 pb-2.5">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto relative h-[64px] w-[332px] max-w-full"
      >
        {/* Unified Scalloped White Outer Silhouette */}
        <svg
          viewBox="0 0 332 64"
          className="h-full w-full drop-shadow-[0_6px_18px_rgba(20,20,20,0.08)]"
          aria-hidden="true"
        >
          <path d={SCALLOPED_DOCK_PATH} fill="#FFFFFF" />
        </svg>

        {/* 5 Circular Buttons Centered Inside Each White Bubble */}
        <div className="pointer-events-none absolute inset-0">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeTab === item.id
            const centerXPercent = ((42 + idx * 62) / 332) * 100

            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onTabChange(item.id)}
                style={{ left: `${centerXPercent}%` }}
                className={cn(
                  'pointer-events-auto absolute top-1/2 flex size-[48px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-150 active:scale-95',
                  item.isCenter
                    ? 'bg-primary text-white hover:brightness-105'
                    : cn(
                        'bg-[#F3F3F2]',
                        isActive
                          ? 'text-primary'
                          : 'text-[#1E1E1E] hover:text-primary/80'
                      )
                )}
              >
                {item.id === 'home' && <HomeNavIcon active={isActive} />}
                {item.id === 'services' && <ExploreNavIcon active={isActive} />}
                {item.id === 'planner' && <SparklesNavIcon />}
                {item.id === 'projects' && (
                  <ProjectsNavIcon active={isActive} />
                )}
                {item.id === 'about' && <ProfileNavIcon active={isActive} />}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
