import { useState } from 'react'
import { Alert } from '../../types/alert'
import { AlertRow } from './AlertRow'
import { AcknowledgeDialog } from './AcknowledgeDialog'

interface AlertGridProps {
  alerts: Alert[]
  selectedEventId: string | null
  onSelectAlert: (eventId: string) => void
  onAcknowledge: (eventId: string) => Promise<void>
}
// comment
export function AlertGrid({
  alerts,
  selectedEventId,
  onSelectAlert,
  onAcknowledge,
}: AlertGridProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isAcknowledging, setIsAcknowledging] = useState(false)

  const selectedAlert = alerts.find((a) => a.eventId === selectedEventId)

  const handleAcknowledgeClick = () => {
    if (selectedAlert) {
      setIsDialogOpen(true)
    }
  }

  const handleConfirm = async () => {
    if (!selectedAlert) return
    setIsAcknowledging(true)
    try {
      await onAcknowledge(selectedAlert.eventId)
      setIsDialogOpen(false)
    } finally {
      setIsAcknowledging(false)
    }
  }

  const handleCancel = () => {
    setIsDialogOpen(false)
  }

  return (
    <>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
        <button
          onClick={handleAcknowledgeClick}
          disabled={!selectedAlert}
          style={{
            padding: '8px 16px',
            backgroundColor: selectedAlert ? '#1976d2' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: selectedAlert ? 'pointer' : 'default',
            fontSize: '14px',
          }}
        >
          Acknowledge Selected
        </button>
        {selectedAlert && (
          <span style={{ alignSelf: 'center', fontSize: '12px', color: '#666' }}>
            Selected: {selectedAlert.eventId}
          </span>
        )}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px', textAlign: 'center', width: '40px' }}></th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Event ID</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Alert Title</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Source</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Priority</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Score</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Detected</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <AlertRow
                key={alert.eventId}
                alert={alert}
                isSelected={selectedEventId === alert.eventId}
                onSelect={onSelectAlert}
              />
            ))}
          </tbody>
        </table>
      </div>

      {alerts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '32px', color: '#999' }}>
          No alerts match the current filter.
        </div>
      )}

      <AcknowledgeDialog
        alert={selectedAlert}
        isOpen={isDialogOpen}
        isLoading={isAcknowledging}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  )
}
