export type PriorityBand = 'Critical' | 'Elevated' | 'Routine'
export type AlertStatus = 'New' | 'Acknowledged'

export interface Alert {
  eventId: string
  title: string
  source: string
  priorityBand: PriorityBand
  priorityScore: number
  status: AlertStatus
  detectedAt: string
}
