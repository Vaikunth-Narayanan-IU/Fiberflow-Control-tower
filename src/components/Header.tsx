import { motion } from 'framer-motion'
import { Cloud, RadioTower } from 'lucide-react'

interface HeaderProps {
  sections: { id: string; label: string }[]
  activeSection: string
  onNavigate: (sectionId: string) => void
  onOpenMeeting: () => void
}

export function Header({ sections, activeSection, onNavigate, onOpenMeeting }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="group flex min-w-fit items-center gap-3 rounded-full pr-2 text-left"
          aria-label="Go to command center overview"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cloud-600 text-white shadow-card shadow-cloud-500/20">
            <Cloud className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-cloud-700">FIBERFLOW</span>
            <span className="block text-xs font-medium text-slate-500">Control Tower</span>
          </span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-1 overflow-x-auto px-3 lg:flex">
          {sections.map((section) => (
            <button
              type="button"
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className={`relative rounded-full px-3 py-2 text-sm font-semibold transition ${
                activeSection === section.id ? 'text-cloud-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {section.label}
              {activeSection === section.id ? (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-cloud-600"
                />
              ) : null}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenMeeting}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-cloud-700 focus:outline-none focus:ring-4 focus:ring-cloud-200"
        >
          <RadioTower className="h-4 w-4" />
          Meeting Mode
        </button>
      </div>
    </header>
  )
}
