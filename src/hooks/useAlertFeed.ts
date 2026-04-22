import { useState, useEffect, useCallback } from 'react'
import { Alert, PriorityBand } from '../types/alert'
import { alertApi } from '../services/alertApi'

export function useAlertFeed() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [filter, setFilter] = useState<PriorityBand | 'All'>('All')
  const [isLoading, setIsLoading] = useState(true)

  const loadAlerts = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await alertApi.fetchAlerts()
      setAlerts(data)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAlerts()
    const interval = setInterval(() => {
      loadAlerts()
    }, 3000)

    return () => clearInterval(interval)
  }, [loadAlerts])

  const filteredAlerts = alerts
    .filter((alert) => (filter === 'All' ? true : alert.priorityBand === filter))
    .sort((a, b) => b.priorityScore - a.priorityScore)

  const selectedAlert = filteredAlerts.find((a) => a.eventId === selectedEventId)

  const handleSelectAlert = (eventId: string) => {
    setSelectedEventId(eventId)
  }

  const handleAcknowledge = async (eventId: string) => {
    await alertApi.acknowledgeAlert(eventId)
    setSelectedEventId(null)
    await loadAlerts()
  }

  return {
    filteredAlerts,
    selectedAlert,
    selectedEventId,
    filter,
    isLoading,
    handleSelectAlert,
    handleAcknowledge,
    setFilter,
  }
}
