import { useEffect, useRef, useState } from 'react'
import { AboutContactScreen } from '@/features/about'
import { HomeScreen } from '@/features/home'
import { PlannerScreen } from '@/features/planner'
import { ProjectsScreen } from '@/features/projects'
import { ScheduleScreen } from '@/features/scheduler'
import { ExploreServicesScreen } from '@/features/services'
import { BottomNav } from '@/shared/components/BottomNav'
import { PhoneFrame } from '@/shared/components/PhoneFrame'
import type { AppTab } from '@/shared/types/navigation.types'

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home')
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<
    string | undefined
  >(undefined)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  )
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeTab, selectedProjectId, isSchedulerOpen])

  function handlePlanService(serviceId: string) {
    setSelectedServiceId(serviceId)
    setIsSchedulerOpen(false)
    setActiveTab('planner')
  }

  function handleOpenProject(projectId: string) {
    setSelectedProjectId(projectId)
    setIsSchedulerOpen(false)
    setActiveTab('projects')
  }

  function handleOpenSchedule(serviceId?: string) {
    if (serviceId) {
      setSelectedServiceId(serviceId)
    }
    setIsSchedulerOpen(true)
  }

  return (
    <PhoneFrame
      scrollRef={scrollRef}
      bottomNav={
        <BottomNav
          activeTab={activeTab}
          onTabChange={(tab) => {
            setIsSchedulerOpen(false)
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
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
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
