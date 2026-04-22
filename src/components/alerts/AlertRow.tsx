import { Alert } from '../../types/alert'

interface AlertRowProps {
  alert: Alert
  isSelected: boolean
  onSelect: (eventId: string) => void
}

export function AlertRow({ alert, isSelected, onSelect }: AlertRowProps) {
  const getPriorityColor = (band: string) => {
    switch (band) {
      case 'Critical':
        return '#d32f2f'
      case 'Elevated':
        return '#f57c00'
      case 'Routine':
        return '#388e3c'
      default:
        return '#666'
    }
  }

  return (
    <tr
      onClick={() => onSelect(alert.eventId)}
      style={{
        backgroundColor: isSelected ? '#e3f2fd' : 'white',
        cursor: 'pointer',
        borderBottom: '1px solid #e0e0e0',
      }}
    >
      <td style={{ padding: '12px', textAlign: 'center', width: '40px' }}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(alert.eventId)}
          onClick={(e) => e.stopPropagation()}
          style={{ cursor: 'pointer' }}
        />
      </td>
      <td style={{ padding: '12px', fontWeight: 500 }}>{alert.eventId}</td>
      <td style={{ padding: '12px' }}>{alert.title}</td>
      <td style={{ padding: '12px' }}>{alert.source}</td>
      <td style={{ padding: '12px', textAlign: 'center' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 600,
            color: 'white',
            backgroundColor: getPriorityColor(alert.priorityBand),
          }}
        >
          {alert.priorityBand}
        </span>
      </td>
      <td style={{ padding: '12px', textAlign: 'center', fontSize: '12px' }}>
        {alert.priorityScore}
      </td>
      <td
        style={{
          padding: '12px',
          textAlign: 'center',
          fontSize: '12px',
          color: alert.status === 'Acknowledged' ? '#4caf50' : '#f57c00',
        }}
      >
        {alert.status}
      </td>
      <td style={{ padding: '12px', fontSize: '12px', color: '#888' }}>
        {new Date(alert.detectedAt).toLocaleTimeString()}
      </td>
    </tr>
  )
}
