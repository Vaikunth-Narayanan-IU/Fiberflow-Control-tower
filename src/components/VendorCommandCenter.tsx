import { motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3, ShieldCheck, TrendingUp, Truck } from 'lucide-react'
import { slaTone, vendorAccent, vendorMetrics } from '../data/vendors'

export function VendorCommandCenter() {
  return (
    <section id="vendors" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Vendor command center</p>
          <h2>Vendor Performance</h2>
        </div>
        <p>TPM-level view of vendor delivery health, documentation completeness, blockers, SLA posture, and escalations.</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white bg-white p-5 shadow-card"
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">Performance comparison</p>
              <h3 className="text-xl font-semibold text-slate-950">Delivery and documentation health</h3>
            </div>
            <BarChart3 className="h-7 w-7 text-cloud-600" />
          </div>
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vendorMetrics} margin={{ top: 8, right: 12, left: -18, bottom: 28 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="vendor" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-12} textAnchor="end" />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip
                  cursor={{ fill: '#eef5ff' }}
                  contentStyle={{
                    border: '1px solid #dbeafe',
                    borderRadius: 18,
                    boxShadow: '0 18px 50px rgba(30, 64, 175, 0.12)',
                  }}
                />
                <Bar dataKey="onTimeDelivery" name="On-time delivery %" fill="#1a73e8" radius={[8, 8, 0, 0]} />
                <Bar
                  dataKey="averageDocumentationCompletion"
                  name="Avg documentation %"
                  fill="#34a853"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid gap-3">
          {vendorMetrics.map((vendor, index) => (
            <motion.div
              key={vendor.vendor}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-white bg-white p-4 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: vendorAccent[vendor.vendor] }}
                  >
                    <Truck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-950">{vendor.vendor}</h3>
                    <p className="text-sm text-slate-500">{vendor.activeProjects} active projects</p>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${slaTone[vendor.slaHealth]}`}>
                  {vendor.slaHealth}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <VendorStat label="On-time" value={`${vendor.onTimeDelivery}%`} icon={TrendingUp} />
                <VendorStat label="Docs" value={`${vendor.averageDocumentationCompletion}%`} icon={ShieldCheck} />
                <VendorStat label="Escalations" value={String(vendor.escalationCount)} icon={BarChart3} />
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${vendor.averageDocumentationCompletion}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-cloud-600"
                />
              </div>
              <p className="mt-3 text-xs font-semibold text-slate-500">{vendor.openBlockers} open blockers</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

interface VendorStatProps {
  label: string
  value: string
  icon: typeof TrendingUp
}

function VendorStat({ label, value, icon: Icon }: VendorStatProps) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <Icon className="h-4 w-4 text-cloud-600" />
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  )
}
