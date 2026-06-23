import { motion } from 'framer-motion'
import { ArrowRight, FileCheck2, Network, ShieldCheck, Users } from 'lucide-react'

export function AboutDemo() {
  const items = [
    {
      icon: Network,
      title: 'Why this matters',
      body: 'Network delivery work fails when project status, vendor evidence, and downstream readiness are tracked in separate places.',
    },
    {
      icon: ShieldCheck,
      title: 'Problems solved',
      body: 'FiberFlow gives TPMs a single operating view for risk, blockers, documentation acceptance, and handoff readiness.',
    },
    {
      icon: Users,
      title: 'TPM responsibility map',
      body: 'The workflows model planning, vendor coordination, delivery tracking, stakeholder communication, and activation governance.',
    },
    {
      icon: FileCheck2,
      title: 'Future enhancements',
      body: 'Real vendor APIs, document ingestion, risk alerts, Jira and Confluence integration, reminders, and live notifications.',
    },
  ]

  return (
    <section id="about" className="section-shell pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[2rem] bg-slate-950 shadow-lift"
      >
        <div className="relative p-6 text-white sm:p-8 lg:p-10">
          <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 1200 420" preserveAspectRatio="none">
            <path d="M0 280 C220 110 410 380 640 190 C850 18 1015 278 1200 120" fill="none" stroke="#4285f4" strokeWidth="3" />
            <path d="M0 350 C250 180 430 420 705 260 C930 130 1010 380 1200 230" fill="none" stroke="#34a853" strokeWidth="2" />
          </svg>
          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold text-blue-200">About this demo</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Built to explore how technical program managers can improve visibility across network infrastructure delivery.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/72">
              This demo was built to explore how technical program managers can improve visibility across network infrastructure
              delivery, vendor documentation handoffs, and downstream stakeholder communication.
            </p>
          </div>

          <div className="relative mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <Icon className="h-6 w-6 text-blue-200" />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{item.body}</p>
                </div>
              )
            })}
          </div>

          <div className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950">
            Vercel and Netlify ready
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
