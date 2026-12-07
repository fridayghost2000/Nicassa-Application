import { useEffect, useRef, useState } from 'react'
import { AboutContactScreen } from '@/features/about'
import {
  HomeScreen,
  NotificationsSheet,
  type NotificationItem,
} from '@/features/home'
import { PlannerScreen } from '@/features/planner'
import { EstimatorScreen } from '@/features/estimator'
import { ProjectsScreen } from '@/features/projects'
import { ScheduleScreen } from '@/features/scheduler'
import { ExploreServicesScreen } from '@/features/services'
import { BottomNav } from '@/shared/components/BottomNav'
import { PhoneFrame } from '@/shared/components/PhoneFrame'
import { NICASSA_PROJECTS } from '@/shared/data/nicassaData'
import type { AppTab } from '@/shared/types/navigation.types'

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Mentor Custom Kitchen',
    message: '65% progress milestone completed on cabinetry & trim.',
    time: '2h ago',
    unread: true,
    target: 'projects',
  },
  {
    id: 'n2',
    title: 'Free Site Visits Open',
    message: 'Lake County & Northeast Ohio walkthrough slots available.',
    time: '1d ago',
    unread: true,
    target: 'schedule',
  },
  {
    id: 'n3',
    title: 'Seasonal Exterior Check',
    message: 'Roofing, siding & concrete estimates ready for spring.',
    time: '3d ago',
    unread: false,
    target: 'services',
  },
]

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home')
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  )
  const [selectedServiceId, setSelectedServiceId] = useState<
    string | undefined
  >(undefined)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  )
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeTab, selectedProjectId, isSchedulerOpen, isEstimatorOpen])

  const unreadCount = notifications.filter((n) => n.unread).length

  function handlePlanService(serviceId: string) {
    setSelectedServiceId(serviceId)
    setIsSchedulerOpen(false)
    setIsEstimatorOpen(false)
    setActiveTab('planner')
  }

  function handleOpenProject(projectId: string) {
    setSelectedProjectId(projectId)
    setIsSchedulerOpen(false)
    setIsEstimatorOpen(false)
    setActiveTab('projects')
  }

  function handleOpenSchedule(serviceId?: string) {
    if (serviceId) {
      setSelectedServiceId(serviceId)
    }
    setIsEstimatorOpen(false)
    setIsSchedulerOpen(true)
  }

  function handleOpenEstimator() {
    setIsSchedulerOpen(false)
    setNotifOpen(false)
    setIsEstimatorOpen(true)
  }

  function handleSelectNotification(item: NotificationItem) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    )
    setNotifOpen(false)
    if (item.target === 'projects') {
      handleOpenProject(NICASSA_PROJECTS[0].id)
    } else if (item.target === 'schedule') {
      handleOpenSchedule()
    } else {
      setIsSchedulerOpen(false)
      setActiveTab('services')
    }
  }

  return (
    <PhoneFrame
      scrollRef={scrollRef}
      overlay={
        <NotificationsSheet
          open={notifOpen}
          notifications={notifications}
          onClose={() => setNotifOpen(false)}
          onMarkAllRead={() =>
            setNotifications((prev) =>
              prev.map((n) => ({ ...n, unread: false }))
            )
          }
          onSelect={handleSelectNotification}
        />
      }
      bottomNav={
        <BottomNav
          activeTab={activeTab}
          onTabChange={(tab) => {
            setIsSchedulerOpen(false)
            setIsEstimatorOpen(false)
            setNotifOpen(false)
            if (tab !== 'projects') {
              setSelectedProjectId(null)
            }
            setActiveTab(tab)
          }}
        />
      }
    >
      {isSchedulerOpen ? (
        <ScheduleScreen
          initialServiceId={selectedServiceId}
          onBack={() => setIsSchedulerOpen(false)}
        />
      ) : isEstimatorOpen ? (
        <EstimatorScreen
          onBack={() => setIsEstimatorOpen(false)}
          onOpenSchedule={(serviceId) => handleOpenSchedule(serviceId)}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              unreadCount={unreadCount}
              onOpenNotifications={() => setNotifOpen(true)}
              onOpenEstimator={handleOpenEstimator}
              onNavigate={setActiveTab}
              onSelectProject={handleOpenProject}
              onSelectServiceForPlan={handlePlanService}
              onOpenSchedule={() => handleOpenSchedule()}
            />
          )}

          {activeTab === 'services' && (
            <ExploreServicesScreen
              onBack={() => setActiveTab('home')}
              onPlanService={handlePlanService}
            />
          )}

          {activeTab === 'planner' && (
            <PlannerScreen
              initialServiceId={selectedServiceId}
              onBack={() => setActiveTab('home')}
              onOpenSchedule={(serviceId) => handleOpenSchedule(serviceId)}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsScreen
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
              onBack={() => setActiveTab('home')}
              onRequestQuote={() => setActiveTab('planner')}
            />
          )}

          {activeTab === 'about' && (
            <AboutContactScreen
              onBack={() => setActiveTab('home')}
              onNavigate={setActiveTab}
              onOpenSchedule={() => handleOpenSchedule()}
            />
          )}
        </>
      )}
    </PhoneFrame>
  )
}

export default App
