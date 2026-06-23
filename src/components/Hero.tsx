import { motion } from 'framer-motion'
import { ArrowRight, Network, ShieldCheck, Sparkles } from 'lucide-react'
import type { Project } from '../types'
import { KpiCards } from './KpiCards'

interface HeroProps {
  projects: Project[]
  selectedProject: Project
  onNavigate: (sectionId: string) => void
}

export function Hero({ projects, selectedProject, onNavigate }: HeroProps) {
  const activeProjects = projects.filter((project) => project.status !== 'Delivered').length
  const atRiskBuilds = projects.filter((project) => project.status === 'At Risk' || project.status === 'Blocked').length
  const vendorBlockers = projects.reduce((sum, project) => sum + project.vendorOpenBlockers, 0)
  const averageDocumentation = Math.round(
    projects.reduce((sum, project) => sum + project.documentationReadiness, 0) / projects.length,
  )
  const onTimeDelivery = Math.round(
    (projects.filter((project) => ['On Track', 'Ready for Handover', 'Delivered'].includes(project.status)).length /
      projects.length) *
      100,
  )

  return (
    <section id="overview" className="relative overflow-hidden px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(66,133,244,0.16),transparent_34%),radial-gradient(circle_at_80%_0%,rgba(52,168,83,0.12),transparent_30%),linear-gradient(180deg,#f8fbff_0%,#ffffff_64%)]" />
      <svg className="fiber-backdrop absolute inset-x-0 top-0 -z-10 h-full w-full opacity-70" viewBox="0 0 1440 620" preserveAspectRatio="none">
        <path d="M-40 250 C220 120 420 380 660 220 C900 60 1050 320 1480 120" />
        <path d="M-60 420 C180 250 360 500 640 360 C940 210 1120 460 1500 280" />
        <path d="M120 90 C330 180 470 120 620 80 C860 20 1040 120 1320 70" />
      </svg>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cloud-200 bg-white/80 px-3 py-1.5 text-sm font-semibold text-cloud-700 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Network infrastructure delivery cockpit
            </div>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] text-slate-950 sm:text-6xl lg:text-7xl">
              Network Delivery Control Tower
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Track fiber builds, vendor handoffs, documentation readiness, and delivery risk from planning through
              activation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('network-map')}
                className="inline-flex items-center gap-2 rounded-full bg-cloud-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-cloud-700 focus:outline-none focus:ring-4 focus:ring-cloud-200"
              >
                Open network map
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('risk-intelligence')}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-cloud-200 hover:text-cloud-700"
              >
                <ShieldCheck className="h-4 w-4" />
                Review risk intelligence
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-lift backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm font-semibold uppercase text-slate-400">Selected route</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">{selectedProject.name}</h2>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cloud-50 text-cloud-700">
                <Network className="h-6 w-6" />
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['Route', selectedProject.route],
                ['Vendor', selectedProject.vendor],
                ['Stage', selectedProject.stage],
                ['Docs', `${selectedProject.documentationReadiness}% ready`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-800">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-10">
          <KpiCards
            activeProjects={activeProjects}
            onTimeDelivery={onTimeDelivery}
            atRiskBuilds={atRiskBuilds}
            handoverReadiness={selectedProject.documentationReadiness}
            vendorBlockers={vendorBlockers}
            averageDocumentation={averageDocumentation}
          />
        </div>
      </div>
    </section>
  )
}
