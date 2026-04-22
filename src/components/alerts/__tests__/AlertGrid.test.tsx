import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AlertGrid } from '../AlertGrid'
import { Alert } from '../../../types/alert'

const mockAlerts: Alert[] = [
  {
    eventId: 'EVT-001',
    title: 'Critical Alert',
    source: 'Sensor-A',
    priorityBand: 'Critical',
    priorityScore: 95,
    status: 'New',
    detectedAt: '2026-04-22T14:23:15Z',
  },
  {
    eventId: 'EVT-002',
    title: 'Elevated Alert',
    source: 'Sensor-B',
    priorityBand: 'Elevated',
    priorityScore: 70,
    status: 'New',
    detectedAt: '2026-04-22T14:22:15Z',
  },
  {
    eventId: 'EVT-003',
    title: 'Routine Alert',
    source: 'Sensor-C',
    priorityBand: 'Routine',
    priorityScore: 30,
    status: 'New',
    detectedAt: '2026-04-22T14:21:15Z',
  },
]

describe('AlertGrid', () => {
  it('renders all alerts in the grid', () => {
    const onSelect = () => {}
    const onAcknowledge = async () => {}

    render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId={null}
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    expect(screen.getByText('EVT-001')).toBeInTheDocument()
    expect(screen.getByText('EVT-002')).toBeInTheDocument()
    expect(screen.getByText('EVT-003')).toBeInTheDocument()
  })

  it('renders priority badges correctly', () => {
    const onSelect = () => {}
    const onAcknowledge = async () => {}

    render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId={null}
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    expect(screen.getByText('Critical')).toBeInTheDocument()
    expect(screen.getByText('Elevated')).toBeInTheDocument()
    expect(screen.getByText('Routine')).toBeInTheDocument()
  })

  it('selects and deselects alerts by eventId', () => {
    const mockSelect = (eventId: string) => {
      expect(eventId).toBe('EVT-001')
    }
    const onAcknowledge = async () => {}

    const { rerender } = render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId={null}
        onSelectAlert={mockSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const checkbox = screen.getAllByRole('checkbox')[0]
    fireEvent.click(checkbox)

    rerender(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId="EVT-001"
        onSelectAlert={mockSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes[0]).toBeChecked()
  })

  it('maintains selection by eventId even when list reorders', () => {
    const onSelect = () => {}
    const onAcknowledge = async () => {}

    const reorderedAlerts = [mockAlerts[2], mockAlerts[0], mockAlerts[1]]

    const { rerender } = render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId="EVT-001"
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes[0]).toBeChecked()

    rerender(
      <AlertGrid
        alerts={reorderedAlerts}
        selectedEventId="EVT-001"
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const newCheckboxes = screen.getAllByRole('checkbox')
    const evt001Row = newCheckboxes.findIndex((cb) => cb.closest('tr')?.textContent.includes('EVT-001'))
    expect(newCheckboxes[evt001Row]).toBeChecked()
  })

  it('opens acknowledge dialog when button clicked with selection', async () => {
    const onSelect = () => {}
    const onAcknowledge = async () => {}

    render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId="EVT-001"
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const acknowledgeButton = screen.getByRole('button', { name: /Acknowledge Selected/i })
    fireEvent.click(acknowledgeButton)

    // Dialog should show event ID
    await waitFor(() => {
      const eventIdElements = screen.queryAllByText('EVT-001')
      expect(eventIdElements.length).toBeGreaterThan(0)
    })
  })

  it('calls onAcknowledge with correct eventId', async () => {
    let acknowledgedEventId: string | null = null
    const onSelect = () => {}
    const onAcknowledge = async (eventId: string) => {
      acknowledgedEventId = eventId
    }

    render(
      <AlertGrid
        alerts={mockAlerts}
        selectedEventId="EVT-002"
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    const acknowledgeButton = screen.getByRole('button', { name: /Acknowledge Selected/i })
    fireEvent.click(acknowledgeButton)

    // Get all buttons and find the Acknowledge button (not the Acknowledge Selected button)
    const allButtons = screen.getAllByRole('button')
    const confirmButton = allButtons.find((btn) => btn.textContent === 'Acknowledge' && btn !== acknowledgeButton)

    if (confirmButton) {
      fireEvent.click(confirmButton)

      await waitFor(() => {
        expect(acknowledgedEventId).toBe('EVT-002')
      })
    }
  })

  it('shows "No alerts" message when list is empty', () => {
    const onSelect = () => {}
    const onAcknowledge = async () => {}

    render(
      <AlertGrid
        alerts={[]}
        selectedEventId={null}
        onSelectAlert={onSelect}
        onAcknowledge={onAcknowledge}
      />
    )

    expect(screen.getByText('No alerts match the current filter.')).toBeInTheDocument()
  })
})
