import { motion } from 'framer-motion'
import { AlertTriangle, ClipboardCheck, FileCheck2 } from 'lucide-react'
import type { Project } from '../types'
import { documentTone, formatDate } from '../utils/formatters'

interface HandoverTrackerProps {
  project: Project
}

export function HandoverTracker({ project }: HandoverTrackerProps) {
  const missingCritical = project.documents.filter((document) => document.critical && document.status === 'Missing')
  const circumference = 2 * Math.PI * 42
  const offset = circumference - (project.documentationReadiness / 100) * circumference

  return (
    <section id="handover" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Vendor documentation handoff</p>
          <h2>Handover Documentation Tracker</h2>
        </div>
        <p>Selected project: {project.name}. Track acceptance readiness before activation and downstream ownership.</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white bg-white p-6 shadow-card"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cloud-50 text-cloud-700">
              <ClipboardCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-500">Readiness score</p>
              <h3 className="text-xl font-semibold text-slate-950">Activation handoff</h3>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative h-44 w-44">
              <svg viewBox="0 0 100 100" className="-rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="9" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#1a73e8"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  whileInView={{ strokeDashoffset: offset }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-semibold text-slate-950">{project.documentationReadiness}%</span>
                <span className="text-sm font-semibold text-slate-500">ready</span>
              </div>
            </div>
          </div>

          {missingCritical.length > 0 ? (
            <div className="mt-6 rounded-3xl border border-red-200 bg-red-50 p-4 text-red-800">
              <div className="flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-5 w-5" />
                Missing critical docs
              </div>
              <p className="mt-2 text-sm leading-6">
                {missingCritical.map((document) => document.name).join(', ')} must be resolved before a clean handoff.
              </p>
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <div className="flex items-center gap-2 font-semibold">
                <FileCheck2 className="h-5 w-5" />
                Critical documents present
              </div>
              <p className="mt-2 text-sm leading-6">The critical handover set is ready for internal acceptance review.</p>
            </div>
          )}
        </motion.div>

        <div className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="min-w-[840px] w-full text-left">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Item</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Owner</th>
                  <th className="px-5 py-4">Last updated</th>
                  <th className="px-5 py-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {project.documents.map((document, index) => (
                  <motion.tr
                    key={document.name}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                    className="text-sm"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {document.name}
                      {document.critical ? <span className="ml-2 text-xs font-semibold text-cloud-600">Critical</span> : null}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${documentTone[document.status]}`}>
                        {document.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{document.owner}</td>
                    <td className="px-5 py-4 text-slate-600">{formatDate(document.lastUpdated)}</td>
                    <td className="max-w-xs px-5 py-4 leading-6 text-slate-500">{document.notes}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
