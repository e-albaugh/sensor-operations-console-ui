import { PriorityBand } from '../../types/alert'

interface PriorityFilterProps {
  currentFilter: PriorityBand | 'All'
  onFilterChange: (filter: PriorityBand | 'All') => void
}

export function PriorityFilter({ currentFilter, onFilterChange }: PriorityFilterProps) {
  const filters: Array<PriorityBand | 'All'> = ['All', 'Critical', 'Elevated', 'Routine']

  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <label style={{ fontWeight: 500, alignSelf: 'center' }}>Filter:</label>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          style={{
            padding: '6px 12px',
            border: currentFilter === filter ? '2px solid #1976d2' : '1px solid #ccc',
            backgroundColor: currentFilter === filter ? '#e3f2fd' : 'white',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: currentFilter === filter ? 600 : 400,
            color: currentFilter === filter ? '#1976d2' : '#333',
          }}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
