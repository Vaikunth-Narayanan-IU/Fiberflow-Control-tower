import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CalendarDays, CheckCircle2, FileText, Network, Truck, Users, X } from 'lucide-react'
import type { Project } from '../types'
import { formatDate, statusTone } from '../utils/formatters'
import { getRiskAssessment, riskColor } from '../utils/riskScoring'

interface ProjectDrawerProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const risk = project ? getRiskAssessment(project) : null

  return (
    <AnimatePresence>
      {project && risk ? (
        <>
          <motion.button
            type="button"
            aria-label="Close project drawer"
            className="fixed inset-0 z-40 cursor-default bg-slate-950/25 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-6 py-5 backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-cloud-700">Project detail drawer</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">{project.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
                  aria-label="Close drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-6 p-6">
              <div className="rounded-[1.75rem] bg-gradient-to-br from-cloud-600 to-slate-950 p-5 text-white shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">{project.fiberType}</span>
                  <span className={`rounded-full bg-white px-3 py-1 text-sm font-semibold ring-1 ${riskColor(risk.score)}`}>
                    Risk {risk.score}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-6 text-white/80">{project.statusSummary}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Network, label: 'Route', value: project.route },
                  { icon: Truck, label: 'Vendor', value: project.vendor },
                  { icon: CalendarDays, label: 'Delivery date', value: formatDate(project.dueDate) },
                  { icon: CheckCircle2, label: 'Current stage', value: project.stage },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <Icon className="h-5 w-5 text-cloud-600" />
                      <p className="mt-3 text-xs font-semibold uppercase text-slate-400">{item.label}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{item.value}</p>
                    </div>
                  )
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ${statusTone[project.status]}`}>
                  {project.status}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600">
                  Docs {project.documentationReadiness}%
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600">
                  {project.region}
                </span>
              </div>

              <DrawerList icon={FileText} title="Key dependencies" items={project.keyDependencies} />
              <DrawerList
                icon={AlertTriangle}
                title="Current blockers"
                items={project.blockers.length > 0 ? project.blockers : ['No active blockers reported.']}
              />
              <DrawerList icon={Users} title="Downstream teams impacted" items={project.downstreamTeams} />
              <DrawerList icon={CheckCircle2} title="Next TPM actions" items={project.nextActions} />
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

interface DrawerListProps {
  icon: typeof FileText
  title: string
  items: string[]
}

function DrawerList({ icon: Icon, title, items }: DrawerListProps) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-cloud-600" />
        <h3 className="font-semibold text-slate-950">{title}</h3>
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cloud-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
