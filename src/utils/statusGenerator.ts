import type { Project, RiskAssessment, StatusUpdate } from '../types'

export const generateStatusUpdate = (project: Project, risk: RiskAssessment): StatusUpdate => ({
  subject: `[Weekly Fiber Delivery] ${project.name} - ${project.status} - due ${project.dueDate}`,
  executiveSummary: `${project.name} is in ${project.stage} with ${project.documentationReadiness}% handover readiness and a ${risk.level.toLowerCase()} risk profile. ${project.statusSummary}`,
  currentStatus: `${project.route} is owned by ${project.vendor}. Current blocker: ${project.currentBlocker}`,
  risks: risk.drivers.join(' '),
  blockers: project.blockers.length > 0 ? project.blockers.join('; ') : 'No active blockers reported.',
  nextActions: project.nextActions.join('; '),
  downstreamMessage: `${project.downstreamTeams.join(', ')} should use this update for activation planning, capacity timing, and handoff readiness.`,
})

export const formatStatusUpdate = (update: StatusUpdate) => `Subject: ${update.subject}

Executive summary:
${update.executiveSummary}

Current status:
${update.currentStatus}

Risks:
${update.risks}

Blockers:
${update.blockers}

Next actions:
${update.nextActions}

Downstream team message:
${update.downstreamMessage}`
