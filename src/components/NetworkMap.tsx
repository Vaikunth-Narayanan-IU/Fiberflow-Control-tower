import { motion } from 'framer-motion'
import { Map, PanelRightOpen } from 'lucide-react'
import type { NetworkNode, Project } from '../types'
import { statusDot, statusTone } from '../utils/formatters'

interface NetworkMapProps {
  nodes: NetworkNode[]
  projects: Project[]
  selectedProjectId: string
  onSelectProject: (project: Project) => void
  onOpenProject: (project: Project) => void
}

const statusStroke = {
  'On Track': '#34a853',
  'At Risk': '#fbbc04',
  Blocked: '#ea4335',
  'Ready for Handover': '#4285f4',
  Delivered: '#64748b',
}

const findNode = (nodes: NetworkNode[], id: string) => nodes.find((node) => node.id === id) ?? nodes[0]

const getPath = (from: NetworkNode, to: NetworkNode, index: number) => {
  const x1 = from.x * 10
  const y1 = from.y * 6
  const x2 = to.x * 10
  const y2 = to.y * 6

  if (from.id === to.id) {
    return `M ${x1 - 28} ${y1} C ${x1 - 90} ${y1 - 72}, ${x1 + 90} ${y1 - 72}, ${x1 + 28} ${y1}`
  }

  const cx = (x1 + x2) / 2
  const cy = (y1 + y2) / 2 - 56 - (index % 4) * 12
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
}

export function NetworkMap({ nodes, projects, selectedProjectId, onSelectProject, onOpenProject }: NetworkMapProps) {
  return (
    <section id="network-map" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Network route map</p>
          <h2>Animated Network Map</h2>
        </div>
        <p>
          Stylized fiber paths show delivery status across long-haul, metro, leased capacity, and inside plant workstreams.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 0.55 }}
          className="map-panel relative overflow-hidden rounded-[2rem] border border-white bg-white p-4 shadow-card"
        >
          <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
            <Map className="h-4 w-4 text-cloud-600" />
            Americas delivery fabric
          </div>
          <svg viewBox="0 0 1000 620" className="h-[520px] w-full min-w-[760px]">
            <defs>
              <linearGradient id="ocean" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#f8fbff" />
                <stop offset="100%" stopColor="#eef5ff" />
              </linearGradient>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="1000" height="620" rx="32" fill="url(#ocean)" />
            <path
              d="M92 180 C180 90 330 72 440 130 C520 174 594 138 666 198 C726 248 812 300 835 396 C867 530 724 590 558 542 C462 514 390 464 308 442 C206 416 104 334 92 180Z"
              fill="#ffffff"
              opacity="0.82"
            />
            <path
              d="M678 372 C735 330 826 360 864 422 C918 512 820 596 716 562 C626 532 608 424 678 372Z"
              fill="#ffffff"
              opacity="0.82"
            />
            <path
              d="M598 520 C664 498 740 540 760 600 L610 620 C566 596 552 548 598 520Z"
              fill="#ffffff"
              opacity="0.82"
            />

            {projects.map((project, index) => {
              const from = findNode(nodes, project.fromNodeId)
              const to = findNode(nodes, project.toNodeId)
              const isSelected = project.id === selectedProjectId
              return (
                <g key={project.id}>
                  <path
                    d={getPath(from, to, index)}
                    className={`fiber-route ${isSelected ? 'fiber-route-selected' : ''}`}
                    stroke={statusStroke[project.status]}
                    onClick={() => {
                      onSelectProject(project)
                      onOpenProject(project)
                    }}
                  />
                  <path d={getPath(from, to, index)} className="fiber-route-flow" stroke={statusStroke[project.status]} />
                </g>
              )
            })}

            {nodes.map((node) => {
              const related = projects.filter((project) => project.fromNodeId === node.id || project.toNodeId === node.id)
              const x = node.x * 10
              const y = node.y * 6
              return (
                <g key={node.id} className="map-node">
                  <circle cx={x} cy={y} r="24" fill="#ffffff" stroke="#dbeafe" strokeWidth="2" filter="url(#softGlow)" />
                  <circle cx={x} cy={y} r="9" fill="#1a73e8" />
                  <text x={x + 18} y={y - 10} className="map-label">
                    {node.city}
                  </text>
                  <text x={x + 18} y={y + 10} className="map-subtle">
                    {related.length} active routes
                  </text>
                </g>
              )
            })}
          </svg>
        </motion.div>

        <div className="space-y-3">
          {projects.slice(0, 8).map((project, index) => (
            <motion.button
              type="button"
              key={project.id}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              onClick={() => {
                onSelectProject(project)
                onOpenProject(project)
              }}
              className={`w-full rounded-3xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-card ${
                project.id === selectedProjectId ? 'border-cloud-200 bg-cloud-50/70' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold text-slate-950">{project.name}</span>
                <PanelRightOpen className="mt-0.5 h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusTone[project.status]}`}>
                  <span className={`h-2 w-2 rounded-full ${statusDot[project.status]}`} />
                  {project.status}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {project.region}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
