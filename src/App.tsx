import { useEffect, useMemo, useState } from 'react'
import { AboutDemo } from './components/AboutDemo'
import { DeliveryPipeline } from './components/DeliveryPipeline'
import { HandoverTracker } from './components/HandoverTracker'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MeetingMode } from './components/MeetingMode'
import { NetworkMap } from './components/NetworkMap'
import { ProjectDrawer } from './components/ProjectDrawer'
import { RiskPanel } from './components/RiskPanel'
import { StatusUpdateGenerator } from './components/StatusUpdateGenerator'
import { VendorCommandCenter } from './components/VendorCommandCenter'
import { networkNodes, projects } from './data/projects'
import type { DeliveryStage, Project } from './types'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'network-map', label: 'Map' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'handover', label: 'Handover' },
  { id: 'risk-intelligence', label: 'Risk' },
  { id: 'vendors', label: 'Vendors' },
  { id: 'status-update', label: 'Update' },
  { id: 'about', label: 'About' },
]

function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id)
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id)
  const [drawerProject, setDrawerProject] = useState<Project | null>(null)
  const [selectedStage, setSelectedStage] = useState<DeliveryStage | 'All'>('All')
  const [isMeetingOpen, setIsMeetingOpen] = useState(false)

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [selectedProjectId],
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      {
        rootMargin: '-24% 0px -54% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const handleNavigate = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectProject = (project: Project) => {
    setSelectedProjectId(project.id)
  }

  const handleOpenProject = (project: Project) => {
    setSelectedProjectId(project.id)
    setDrawerProject(project)
  }

  return (
    <div className="min-h-screen bg-cloud-50 text-slate-900">
      <Header
        sections={sections}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenMeeting={() => setIsMeetingOpen(true)}
      />
      <main>
        <Hero projects={projects} selectedProject={selectedProject} onNavigate={handleNavigate} />
        <NetworkMap
          nodes={networkNodes}
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
          onOpenProject={handleOpenProject}
        />
        <DeliveryPipeline
          projects={projects}
          selectedProjectId={selectedProjectId}
          selectedStage={selectedStage}
          onSelectProject={handleSelectProject}
          onOpenProject={handleOpenProject}
          onSelectStage={setSelectedStage}
        />
        <HandoverTracker project={selectedProject} />
        <RiskPanel project={selectedProject} />
        <VendorCommandCenter />
        <StatusUpdateGenerator project={selectedProject} />
        <AboutDemo />
      </main>
      <ProjectDrawer project={drawerProject} onClose={() => setDrawerProject(null)} />
      <MeetingMode project={selectedProject} isOpen={isMeetingOpen} onClose={() => setIsMeetingOpen(false)} />
    </div>
  )
}

export default App
