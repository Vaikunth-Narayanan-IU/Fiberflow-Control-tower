import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, ClipboardList, FileWarning, Handshake, Network, X } from 'lucide-react'
import type { Project } from '../types'
import { formatDate } from '../utils/formatters'

interface MeetingModeProps {
  project: Project
  isOpen: boolean
  onClose: () => void
}

export function MeetingMode({ project, isOpen, onClose }: MeetingModeProps) {
  const documentationGaps = project.documents
    .filter((document) => document.status === 'Missing' || document.status === 'In Review')
    .slice(0, 4)
    .map((document) => `${document.name}: ${document.status}`)

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close meeting mode"
            className="absolute inset-0 cursor-default bg-slate-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="absolute inset-x-4 top-6 mx-auto max-h-[calc(100vh-3rem)] max-w-6xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 p-5 backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-cloud-700">Meeting Mode</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">{project.name}</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {project.route} - {project.stage} - due {formatDate(project.dueDate)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-950"
                  aria-label="Close meeting mode"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="grid gap-4 p-5 lg:grid-cols-3">
              <MeetingPanel icon={CalendarDays} title="This week's changes" items={project.weeklyChanges} />
              <MeetingPanel icon={CheckCircle2} title="Decisions needed" items={project.decisionsNeeded} />
              <MeetingPanel icon={Handshake} title="Vendor asks" items={project.vendorAsks} />
              <MeetingPanel icon={Network} title="Engineering dependencies" items={project.engineeringDependencies} />
              <MeetingPanel icon={FileWarning} title="Documentation gaps" items={documentationGaps} />
              <MeetingPanel
                icon={ClipboardList}
                title="Next milestone"
                items={[`Move ${project.stage} forward by resolving: ${project.currentBlocker}`, ...project.nextActions.slice(0, 2)]}
              />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}

interface MeetingPanelProps {
  icon: typeof CalendarDays
  title: string
  items: string[]
}

function MeetingPanel({ icon: Icon, title, items }: MeetingPanelProps) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-cloud-700 shadow-sm">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-semibold text-slate-950">{title}</h3>
      </div>
      <ul className="mt-4 space-y-3">
        {(items.length > 0 ? items : ['No open items.']).map((item) => (
          <li key={item} className="rounded-2xl bg-white p-3 text-sm leading-6 text-slate-600 shadow-sm">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
