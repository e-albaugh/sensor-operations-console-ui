import { describe, it, expect, beforeEach } from 'vitest'
import { alertApi } from '../alertApi'

describe('alertApi', () => {
  beforeEach(() => {
    alertApi.resetForTesting()
  })

  it('fetchAlerts returns mock data', async () => {
    const alerts = await alertApi.fetchAlerts()
    expect(alerts.length).toBeGreaterThan(0)
    expect(alerts[0]).toHaveProperty('eventId')
    expect(alerts[0]).toHaveProperty('title')
    expect(alerts[0]).toHaveProperty('priorityBand')
  })

  it('acknowledgeAlert marks alert as acknowledged', async () => {
    const alerts = await alertApi.fetchAlerts()
    const firstAlert = alerts[0]

    await alertApi.acknowledgeAlert(firstAlert.eventId)

    const updatedAlerts = await alertApi.fetchAlerts()
    const acknowledged = updatedAlerts.find((a) => a.eventId === firstAlert.eventId)
    expect(acknowledged?.status).toBe('Acknowledged')
  })

  it('acknowledgeAlert only affects the specified eventId', async () => {
    const alerts = await alertApi.fetchAlerts()
    const firstAlert = alerts[0]
    const secondAlert = alerts[1]

    await alertApi.acknowledgeAlert(firstAlert.eventId)

    const updatedAlerts = await alertApi.fetchAlerts()
    const acked = updatedAlerts.find((a) => a.eventId === firstAlert.eventId)
    const notAcked = updatedAlerts.find((a) => a.eventId === secondAlert.eventId)

    expect(acked?.status).toBe('Acknowledged')
    expect(notAcked?.status).toBe('New')
  })

  it('resetForTesting clears acknowledged alerts', async () => {
    const alerts = await alertApi.fetchAlerts()
    await alertApi.acknowledgeAlert(alerts[0].eventId)

    alertApi.resetForTesting()

    const resetAlerts = await alertApi.fetchAlerts()
    expect(resetAlerts.every((a) => a.status === 'New')).toBe(true)
  })
})
