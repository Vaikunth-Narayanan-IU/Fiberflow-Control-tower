import type { Project, RiskAssessment } from '../types'

export const DEMO_TODAY = new Date('2026-06-22T12:00:00')

const dayMs = 1000 * 60 * 60 * 24

export const daysUntilDue = (dueDate: string) =>
  Math.ceil((new Date(`${dueDate}T12:00:00`).getTime() - DEMO_TODAY.getTime()) / dayMs)

export const hasMissingCriticalDocument = (project: Project) =>
  project.documents.some((document) => document.critical && document.status === 'Missing')

export const getRiskAssessment = (project: Project): RiskAssessment => {
  const drivers: string[] = []
  let score = 18
  const daysToDue = daysUntilDue(project.dueDate)

  if (daysToDue <= 14 && project.status !== 'Delivered') {
    score += 16
    drivers.push(`Delivery date is ${daysToDue} days away.`)
  }

  if (project.documentationReadiness < 70) {
    score += 18
    drivers.push(`Documentation readiness is ${project.documentationReadiness}%.`)
  }

  if (project.status === 'Blocked') {
    score += 20
    drivers.push('Current project state is blocked.')
  }

  if (project.vendorOpenBlockers > 0) {
    score += Math.min(16, project.vendorOpenBlockers * 4)
    drivers.push(`${project.vendorOpenBlockers} vendor blocker${project.vendorOpenBlockers === 1 ? '' : 's'} open.`)
  }

  if (hasMissingCriticalDocument(project)) {
    score += 14
    drivers.push('One or more critical handover documents are missing.')
  }

  if (project.permittingDelayed) {
    score += 12
    drivers.push('Permitting is delayed or has unresolved comments.')
  }

  if (project.stageAgeDays > 14 && project.stage !== 'Delivered') {
    score += 10
    drivers.push(`Project has been in ${project.stage} for ${project.stageAgeDays} days.`)
  }

  const boundedScore = Math.min(100, Math.max(0, score))
  const level =
    boundedScore >= 82 ? 'Critical' : boundedScore >= 65 ? 'High' : boundedScore >= 42 ? 'Medium' : 'Low'

  const recommendedAction =
    level === 'Critical'
      ? 'Run an escalation review with vendor leadership, engineering, and impacted downstream owners within 24 hours.'
      : level === 'High'
        ? 'Create a recovery plan, assign named owners to blockers, and send a downstream risk notice this week.'
        : level === 'Medium'
          ? 'Tighten follow-up cadence and confirm the next milestone acceptance criteria.'
          : 'Keep the project on the normal weekly TPM operating cadence.'

  const downstreamImpact =
    level === 'Critical'
      ? `${project.downstreamTeams.slice(0, 2).join(' and ')} should expect activation or capacity planning risk.`
      : level === 'High'
        ? `${project.downstreamTeams[0]} needs schedule visibility before committing dependent work.`
        : level === 'Medium'
          ? `Downstream impact is manageable if ${project.nextActions[0].toLowerCase()} stays on track.`
          : 'No material downstream impact is expected at this time.'

  return {
    score: boundedScore,
    level,
    drivers: drivers.length > 0 ? drivers.slice(0, 3) : ['No material schedule, blocker, or documentation risk detected.'],
    recommendedAction,
    downstreamImpact,
  }
}

export const riskColor = (score: number) => {
  if (score >= 82) return 'text-red-700 bg-red-50 ring-red-200'
  if (score >= 65) return 'text-orange-700 bg-orange-50 ring-orange-200'
  if (score >= 42) return 'text-amber-700 bg-amber-50 ring-amber-200'
  return 'text-emerald-700 bg-emerald-50 ring-emerald-200'
}
