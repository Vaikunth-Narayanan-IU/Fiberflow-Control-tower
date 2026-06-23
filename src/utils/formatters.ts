import type { DocumentStatus, ProjectStatus } from '../types'

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`))

export const percent = (value: number) => `${Math.round(value)}%`

export const statusTone: Record<ProjectStatus, string> = {
  'On Track': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'At Risk': 'bg-amber-50 text-amber-700 ring-amber-200',
  Blocked: 'bg-red-50 text-red-700 ring-red-200',
  'Ready for Handover': 'bg-sky-50 text-sky-700 ring-sky-200',
  Delivered: 'bg-slate-100 text-slate-700 ring-slate-200',
}

export const statusDot: Record<ProjectStatus, string> = {
  'On Track': 'bg-emerald-500',
  'At Risk': 'bg-amber-400',
  Blocked: 'bg-red-500',
  'Ready for Handover': 'bg-sky-500',
  Delivered: 'bg-slate-500',
}

export const documentTone: Record<DocumentStatus, string> = {
  Accepted: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Received: 'bg-sky-50 text-sky-700 ring-sky-200',
  'In Review': 'bg-amber-50 text-amber-700 ring-amber-200',
  Missing: 'bg-red-50 text-red-700 ring-red-200',
}
