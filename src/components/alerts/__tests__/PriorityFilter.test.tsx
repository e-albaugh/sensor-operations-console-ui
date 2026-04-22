import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PriorityFilter } from '../PriorityFilter'

describe('PriorityFilter', () => {
  it('renders all filter options', () => {
    const onChange = () => {}

    render(<PriorityFilter currentFilter="All" onFilterChange={onChange} />)

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Critical' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Elevated' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Routine' })).toBeInTheDocument()
  })

  it('highlights the current filter', () => {
    const onChange = () => {}

    const { rerender } = render(
      <PriorityFilter currentFilter="All" onFilterChange={onChange} />
    )

    let allButton = screen.getByRole('button', { name: 'All' })
    expect(allButton.style.border).toContain('2px solid')

    rerender(<PriorityFilter currentFilter="Critical" onFilterChange={onChange} />)

    const criticalButton = screen.getByRole('button', { name: 'Critical' })
    expect(criticalButton.style.border).toContain('2px solid')
  })

  it('calls onFilterChange when a filter is clicked', () => {
    let selectedFilter = ''
    const onChange = (filter: any) => {
      selectedFilter = filter
    }

    render(<PriorityFilter currentFilter="All" onFilterChange={onChange} />)

    const criticalButton = screen.getByRole('button', { name: 'Critical' })
    fireEvent.click(criticalButton)

    expect(selectedFilter).toBe('Critical')
  })

  it('preserves filter selection across re-renders', () => {
    const onChange = () => {}

    const { rerender } = render(
      <PriorityFilter currentFilter="Elevated" onFilterChange={onChange} />
    )

    let elevatedButton = screen.getByRole('button', { name: 'Elevated' })
    expect(elevatedButton.style.border).toContain('2px solid')

    rerender(<PriorityFilter currentFilter="Elevated" onFilterChange={onChange} />)

    elevatedButton = screen.getByRole('button', { name: 'Elevated' })
    expect(elevatedButton.style.border).toContain('2px solid')
  })
})
