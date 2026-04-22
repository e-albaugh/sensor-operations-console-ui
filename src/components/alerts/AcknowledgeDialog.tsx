import { Alert } from '../../types/alert'

interface AcknowledgeDialogProps {
  alert: Alert | undefined
  isOpen: boolean
  isLoading: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function AcknowledgeDialog({
  alert,
  isOpen,
  isLoading,
  onConfirm,
  onCancel,
}: AcknowledgeDialogProps) {
  if (!isOpen || !alert) {
    return null
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onCancel}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '400px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '18px' }}>
          Acknowledge Alert
        </h2>

        <div style={{ marginBottom: '16px', lineHeight: 1.6 }}>
          <div style={{ marginBottom: '12px' }}>
            <strong>Event ID:</strong>
            <div
              style={{
                backgroundColor: '#f5f5f5',
                padding: '8px',
                borderRadius: '4px',
                fontFamily: 'monospace',
                marginTop: '4px',
              }}
            >
              {alert.eventId}
            </div>
          </div>

          <div>
            <strong>Alert:</strong>
            <div style={{ marginTop: '4px' }}>{alert.title}</div>
          </div>
        </div>

        <p style={{ margin: '16px 0', fontSize: '14px', color: '#666' }}>
          This will mark the alert as acknowledged and remove it from the active list.
        </p>

        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button
            onClick={onCancel}
            disabled={isLoading}
            style={{
              padding: '8px 16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              backgroundColor: 'white',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              backgroundColor: '#d32f2f',
              color: 'white',
              cursor: isLoading ? 'default' : 'pointer',
              fontSize: '14px',
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? 'Acknowledging...' : 'Acknowledge'}
          </button>
        </div>
      </div>
    </div>
  )
}
