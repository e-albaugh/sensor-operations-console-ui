import { AlertGrid } from '../components/alerts/AlertGrid'
import { PriorityFilter } from '../components/alerts/PriorityFilter'
import { useAlertFeed } from '../hooks/useAlertFeed'

export function OperatorConsolePage() {
  const {
    filteredAlerts,
    selectedEventId,
    filter,
    isLoading,
    handleSelectAlert,
    handleAcknowledge,
    setFilter,
  } = useAlertFeed()

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '24px' }}>Sensor Operations Console</h1>
        <p style={{ margin: '0', fontSize: '14px', color: '#888' }}>
          Monitor, prioritize, and acknowledge sensor alerts
        </p>
      </div>

      {isLoading && (
        <div
          style={{
            padding: '16px',
            backgroundColor: '#e3f2fd',
            borderRadius: '4px',
            marginBottom: '16px',
            fontSize: '14px',
          }}
        >
          Loading alerts...
        </div>
      )}

      <PriorityFilter currentFilter={filter} onFilterChange={setFilter} />

      <AlertGrid
        alerts={filteredAlerts}
        selectedEventId={selectedEventId}
        onSelectAlert={handleSelectAlert}
        onAcknowledge={handleAcknowledge}
      />
    </div>
  )
}
