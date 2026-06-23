import type { SlaHealth, VendorMetric } from '../types'

export const vendorNames = [
  'NorthStar Fiber',
  'MetroLink Systems',
  'TerraWave Networks',
  'CloudRoute Partners',
  'Horizon Telecom',
] as const

export const vendorAccent: Record<string, string> = {
  'NorthStar Fiber': '#4285f4',
  'MetroLink Systems': '#34a853',
  'TerraWave Networks': '#fbbc04',
  'CloudRoute Partners': '#1a73e8',
  'Horizon Telecom': '#ea4335',
}

export const slaTone: Record<SlaHealth, string> = {
  Healthy: 'text-emerald-700 bg-emerald-50 ring-emerald-200',
  Watch: 'text-amber-700 bg-amber-50 ring-amber-200',
  Critical: 'text-red-700 bg-red-50 ring-red-200',
}

export const vendorMetrics: VendorMetric[] = [
  {
    vendor: 'NorthStar Fiber',
    activeProjects: 4,
    onTimeDelivery: 91,
    averageDocumentationCompletion: 82,
    openBlockers: 3,
    slaHealth: 'Healthy',
    escalationCount: 1,
  },
  {
    vendor: 'MetroLink Systems',
    activeProjects: 3,
    onTimeDelivery: 84,
    averageDocumentationCompletion: 74,
    openBlockers: 4,
    slaHealth: 'Watch',
    escalationCount: 2,
  },
  {
    vendor: 'TerraWave Networks',
    activeProjects: 2,
    onTimeDelivery: 78,
    averageDocumentationCompletion: 63,
    openBlockers: 5,
    slaHealth: 'Critical',
    escalationCount: 4,
  },
  {
    vendor: 'CloudRoute Partners',
    activeProjects: 2,
    onTimeDelivery: 88,
    averageDocumentationCompletion: 79,
    openBlockers: 2,
    slaHealth: 'Healthy',
    escalationCount: 1,
  },
  {
    vendor: 'Horizon Telecom',
    activeProjects: 1,
    onTimeDelivery: 81,
    averageDocumentationCompletion: 71,
    openBlockers: 2,
    slaHealth: 'Watch',
    escalationCount: 2,
  },
]
