import { motion } from 'framer-motion'
import { AlertTriangle, Gauge, ShieldCheck, Zap } from 'lucide-react'
import type { Project } from '../types'
import { getRiskAssessment, riskColor } from '../utils/riskScoring'

interface RiskPanelProps {
  project: Project
}

export function RiskPanel({ project }: RiskPanelProps) {
  const risk = getRiskAssessment(project)

  return (
    <section id="risk-intelligence" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Rule-based intelligence</p>
          <h2>Risk Intelligence Panel</h2>
        </div>
        <p>Risk increases with near-term due dates, low documentation readiness, blockers, delayed permitting, and stage age.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white bg-white p-6 shadow-card"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-500">Overall risk score</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-950">{project.name}</h3>
            </div>
            <Gauge className="h-8 w-8 text-cloud-600" />
          </div>
          <div className="mt-8 flex items-end gap-5">
            <span className="text-7xl font-semibold leading-none text-slate-950">{risk.score}</span>
            <span className={`mb-2 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ${riskColor(risk.score)}`}>
              {risk.level}
            </span>
          </div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${risk.score}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-cloud-500 via-amber-400 to-red-500"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="grid gap-4 md:grid-cols-3"
        >
          <div className="rounded-[2rem] border border-white bg-white p-5 shadow-card md:col-span-1">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h3 className="font-semibold text-slate-950">Top drivers</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {risk.drivers.map((driver) => (
                <li key={driver} className="rounded-2xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                  {driver}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white bg-white p-5 shadow-card md:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-cloud-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-cloud-800">
                  <ShieldCheck className="h-5 w-5" />
                  Recommended TPM action
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-700">{risk.recommendedAction}</p>
              </div>
              <div className="rounded-3xl bg-slate-950 p-5 text-white">
                <div className="flex items-center gap-2 font-semibold">
                  <Zap className="h-5 w-5 text-yellow-300" />
                  Expected downstream impact
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">{risk.downstreamImpact}</p>
              </div>
            </div>
            <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-slate-950">Current blocker</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{project.currentBlocker}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
