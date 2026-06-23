import { motion } from 'framer-motion'
import { CalendarDays, FileCheck2, GitBranch, Truck } from 'lucide-react'
import { deliveryStages } from '../data/projects'
import type { DeliveryStage, Project } from '../types'
import { formatDate, statusDot, statusTone } from '../utils/formatters'
import { getRiskAssessment, riskColor } from '../utils/riskScoring'

interface DeliveryPipelineProps {
  projects: Project[]
  selectedProjectId: string
  selectedStage: DeliveryStage | 'All'
  onSelectProject: (project: Project) => void
  onOpenProject: (project: Project) => void
  onSelectStage: (stage: DeliveryStage | 'All') => void
}

export function DeliveryPipeline({
  projects,
  selectedProjectId,
  selectedStage,
  onSelectProject,
  onOpenProject,
  onSelectStage,
}: DeliveryPipelineProps) {
  const visibleStages = selectedStage === 'All' ? deliveryStages : deliveryStages.filter((stage) => stage === selectedStage)

  return (
    <section id="pipeline" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Delivery operating system</p>
          <h2>Project Delivery Pipeline</h2>
        </div>
        <p>Stage-based flow for planning, vendor kickoff, permitting, construction, testing, handover, and delivery.</p>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {(['All', ...deliveryStages] as const).map((stage) => (
          <button
            type="button"
            key={stage}
            onClick={() => onSelectStage(stage)}
            className={`min-w-fit rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedStage === stage ? 'bg-cloud-600 text-white shadow-card' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-cloud-700'
            }`}
          >
            {stage}
          </button>
        ))}
      </div>

      <div className="grid auto-cols-[310px] grid-flow-col gap-4 overflow-x-auto pb-4">
        {visibleStages.map((stage) => {
          const stageProjects = projects.filter((project) => project.stage === stage)
          return (
            <div key={stage} className="min-h-[360px] rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-3">
              <div className="flex items-center justify-between px-2 py-2">
                <div>
                  <h3 className="font-semibold text-slate-900">{stage}</h3>
                  <p className="text-xs font-medium text-slate-500">{stageProjects.length} project{stageProjects.length === 1 ? '' : 's'}</p>
                </div>
                <GitBranch className="h-5 w-5 text-cloud-600" />
              </div>

              <div className="mt-2 space-y-3">
                {stageProjects.map((project, index) => {
                  const risk = getRiskAssessment(project)
                  const isSelected = project.id === selectedProjectId
                  return (
                    <motion.button
                      type="button"
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.03 }}
                      onClick={() => {
                        onSelectProject(project)
                        onOpenProject(project)
                      }}
                      className={`w-full rounded-3xl border p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-card ${
                        isSelected ? 'border-cloud-300 bg-white ring-4 ring-cloud-100' : 'border-white bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold leading-5 text-slate-950">{project.name}</h4>
                          <p className="mt-1 text-xs font-medium text-slate-500">{project.fiberType}</p>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${riskColor(risk.score)}`}>
                          {risk.score}
                        </span>
                      </div>

                      <div className="mt-4 grid gap-2 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-2">
                          <Truck className="h-3.5 w-3.5 text-slate-400" />
                          {project.vendor}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                          {formatDate(project.dueDate)}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <FileCheck2 className="h-3.5 w-3.5 text-slate-400" />
                          Docs {project.documentationReadiness}% ready
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusTone[project.status]}`}>
                          <span className={`h-2 w-2 rounded-full ${statusDot[project.status]}`} />
                          {project.status}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                          {project.region}
                        </span>
                      </div>

                      <p className="mt-4 line-clamp-2 text-xs leading-5 text-slate-500">{project.currentBlocker}</p>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
