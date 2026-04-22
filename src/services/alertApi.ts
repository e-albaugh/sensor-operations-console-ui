import { Alert } from '../types/alert'
import mockAlertsData from '../mocks/alerts/burstScenarioA.json'

let acknowledgedAlerts: Set<string> = new Set()

export const alertApi = {
  async fetchAlerts(): Promise<Alert[]> {
    await new Promise((resolve) => setTimeout(resolve, 100))
    return mockAlertsData.map((alert) => ({
      ...alert,
      status: acknowledgedAlerts.has(alert.eventId) ? 'Acknowledged' : 'New',
    })) as Alert[]
  },

  async acknowledgeAlert(eventId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 150))
    acknowledgedAlerts.add(eventId)
  },

  resetForTesting(): void {
    acknowledgedAlerts.clear()
  },
}
