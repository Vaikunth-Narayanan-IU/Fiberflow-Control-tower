import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, ClipboardCheck, FileCheck2, Gauge, Truck } from 'lucide-react'

interface Kpi {
  label: string
  value: string
  detail: string
  icon: typeof Gauge
  tone: string
}

interface KpiCardsProps {
  activeProjects: number
  onTimeDelivery: number
  atRiskBuilds: number
  handoverReadiness: number
  vendorBlockers: number
  averageDocumentation: number
}

export function KpiCards({
  activeProjects,
  onTimeDelivery,
  atRiskBuilds,
  handoverReadiness,
  vendorBlockers,
  averageDocumentation,
}: KpiCardsProps) {
  const kpis: Kpi[] = [
    {
      label: 'Active Projects',
      value: String(activeProjects),
      detail: 'In delivery motion',
      icon: Gauge,
      tone: 'from-cloud-500 to-sky-500',
    },
    {
      label: 'On-Time Delivery',
      value: `${onTimeDelivery}%`,
      detail: 'Healthy or delivered',
      icon: CheckCircle2,
      tone: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'At-Risk Builds',
      value: String(atRiskBuilds),
      detail: 'Need TPM focus',
      icon: AlertTriangle,
      tone: 'from-amber-400 to-orange-500',
    },
    {
      label: 'Handover Readiness',
      value: `${handoverReadiness}%`,
      detail: 'Selected project',
      icon: ClipboardCheck,
      tone: 'from-blue-500 to-indigo-500',
    },
    {
      label: 'Vendor Blockers',
      value: String(vendorBlockers),
      detail: 'Open across vendors',
      icon: Truck,
      tone: 'from-red-500 to-rose-500',
    },
    {
      label: 'Avg Documentation',
      value: `${averageDocumentation}%`,
      detail: 'Across portfolio',
      icon: FileCheck2,
      tone: 'from-slate-700 to-slate-500',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon
        return (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: index * 0.04 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-white/80 bg-white/90 p-4 shadow-card backdrop-blur"
          >
            <div className="flex items-center justify-between gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${kpi.tone} text-white`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">Live</span>
            </div>
            <div className="mt-5">
              <p className="text-3xl font-semibold text-slate-950">{kpi.value}</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{kpi.label}</p>
              <p className="mt-1 text-xs text-slate-500">{kpi.detail}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
