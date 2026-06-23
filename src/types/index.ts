export type FiberType = 'Long-haul dark fiber' | 'Metro fiber' | 'Leased circuit' | 'Inside plant fiber'

export type DeliveryStage =
  | 'Planning'
  | 'Vendor Kickoff'
  | 'Permitting'
  | 'Construction'
  | 'Splicing & Testing'
  | 'Handover Documentation'
  | 'Delivered'

export type ProjectStatus = 'On Track' | 'At Risk' | 'Blocked' | 'Ready for Handover' | 'Delivered'

export type DocumentStatus = 'Received' | 'Missing' | 'In Review' | 'Accepted'

export type DocumentOwner = 'Vendor' | 'TPM' | 'Engineering' | 'Downstream Team'

export type SlaHealth = 'Healthy' | 'Watch' | 'Critical'

export interface NetworkNode {
  id: string
  city: string
  country: string
  x: number
  y: number
}

export interface DocumentItem {
  name: string
  status: DocumentStatus
  owner: DocumentOwner
  lastUpdated: string
  notes: string
  critical?: boolean
}

export interface Project {
  id: string
  name: string
  route: string
  fromNodeId: string
  toNodeId: string
  fiberType: FiberType
  vendor: string
  region: string
  dueDate: string
  stage: DeliveryStage
  status: ProjectStatus
  currentBlocker: string
  documentationReadiness: number
  stageAgeDays: number
  permittingDelayed: boolean
  vendorOpenBlockers: number
  statusSummary: string
  keyDependencies: string[]
  blockers: string[]
  downstreamTeams: string[]
  nextActions: string[]
  weeklyChanges: string[]
  decisionsNeeded: string[]
  vendorAsks: string[]
  engineeringDependencies: string[]
  documents: DocumentItem[]
}

export interface VendorMetric {
  vendor: string
  activeProjects: number
  onTimeDelivery: number
  averageDocumentationCompletion: number
  openBlockers: number
  slaHealth: SlaHealth
  escalationCount: number
}

export interface RiskAssessment {
  score: number
  level: 'Low' | 'Medium' | 'High' | 'Critical'
  drivers: string[]
  recommendedAction: string
  downstreamImpact: string
}

export interface StatusUpdate {
  subject: string
  executiveSummary: string
  currentStatus: string
  risks: string
  blockers: string
  nextActions: string
  downstreamMessage: string
}
