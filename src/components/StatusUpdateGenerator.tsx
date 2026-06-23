import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, FileText } from 'lucide-react'
import type { Project } from '../types'
import { getRiskAssessment } from '../utils/riskScoring'
import { formatStatusUpdate, generateStatusUpdate } from '../utils/statusGenerator'

interface StatusUpdateGeneratorProps {
  project: Project
}

export function StatusUpdateGenerator({ project }: StatusUpdateGeneratorProps) {
  const [copied, setCopied] = useState(false)
  const update = useMemo(() => generateStatusUpdate(project, getRiskAssessment(project)), [project])
  const formatted = useMemo(() => formatStatusUpdate(update), [update])

  const copyUpdate = async () => {
    try {
      await navigator.clipboard.writeText(formatted)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="status-update" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TPM communication</p>
          <h2>Weekly TPM Status Update Generator</h2>
        </div>
        <p>Local generation logic converts project telemetry into a clean status update for stakeholders and downstream teams.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[2rem] border border-white bg-white p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cloud-50 text-cloud-700">
              <FileText className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-500">Generated from selected project</p>
              <h3 className="text-xl font-semibold text-slate-950">{project.name}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={copyUpdate}
            className="inline-flex items-center gap-2 rounded-full bg-cloud-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-cloud-700 focus:outline-none focus:ring-4 focus:ring-cloud-200"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy Status Update'}
          </button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <StatusBlock label="Subject line" value={update.subject} />
            <StatusBlock label="Executive summary" value={update.executiveSummary} />
            <StatusBlock label="Current status" value={update.currentStatus} />
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-white">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-white/80">{formatted}</pre>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function StatusBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  )
}
