# Sensor Operations Console UI

A professional operator console for monitoring, prioritizing, and acknowledging sensor alerts.

## Overview

This application demonstrates a realistic fix for a late-cycle defect where alert acknowledgment must remain bound to the correct alert during live reprioritization. The key technical insight is that **selection and acknowledgment must be tracked by immutable `eventId`, not by row position**, since alerts are continuously reprioritized and reordered.

## Demo Story

**The Bug**: In the original buggy implementation, selection was tied to the row index. When alerts were reprioritized and reordered every few seconds, an operator's selected alert would change—acknowledging a selected alert would unknowingly target a different alert if the list had reordered.

**The Fix**: The corrected implementation binds selection and acknowledgment to the immutable `eventId`. When the list reorders, the selected logical alert remains the same, and acknowledgment is always submitted with the correct event ID.

## Features

- **Live Alert Grid**: Displays sensor alerts with priority badges, source information, and status
- **Priority Filtering**: Filter alerts by Critical, Elevated, Routine, or All
- **Row Selection**: Select alerts by eventId (stable across reordering)
- **Acknowledgment Workflow**: Confirmation dialog with visible event ID before acknowledgment
- **Simulated Refresh**: Alerts are fetched and reprioritized every 3 seconds
- **Professional UI**: Clean, minimal styling suitable for an internal operations tool

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast bundling and development
- **Vitest** + **React Testing Library** for unit and component testing
- **Mock Data**: No backend required; uses simulated alert feed

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens the console at `http://localhost:5173`

## Testing

Run all tests:
```bash
npm test
```

Run tests in UI mode:
```bash
npm run test:ui
```

Run type checking:
```bash
npm run type-check
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  App.tsx                          # Root component
  main.tsx                         # Entry point
  types/
    alert.ts                       # Alert type definitions
  components/
    alerts/
      AlertGrid.tsx               # Main alert table
      AlertRow.tsx                # Individual alert row
      PriorityFilter.tsx          # Priority filter controls
      AcknowledgeDialog.tsx       # Confirmation dialog
      __tests__/
        AlertGrid.test.tsx        # Grid component tests
        PriorityFilter.test.tsx   # Filter component tests
  hooks/
    useAlertFeed.ts               # Alert state and refresh logic
  services/
    alertApi.ts                   # Mocked API calls
    __tests__/
      alertApi.test.ts            # API tests
  routes/
    OperatorConsolePage.tsx       # Main page component
  mocks/
    alerts/
      burstScenarioA.json         # Mock alert data
  styles/
    app.css                       # Global styling
```

## Key Implementation Details

### EventId-based Selection

The `useAlertFeed` hook maintains selection by `eventId`:

```typescript
const [selectedEventId, setSelectedEventId] = useState<string | null>(null)

// Find selected alert by eventId, not position
const selectedAlert = filteredAlerts.find((a) => a.eventId === selectedEventId)
```

### Acknowledgment with Event ID

When an alert is acknowledged, the event ID is always submitted:

```typescript
const handleAcknowledge = async (eventId: string) => {
  await alertApi.acknowledgeAlert(eventId)
  setSelectedEventId(null)
  await loadAlerts()
}
```

### Filter Persistence

The filter state persists across refresh cycles:

```typescript
const [filter, setFilter] = useState<PriorityBand | 'All'>('All')

useEffect(() => {
  const interval = setInterval(() => {
    loadAlerts()
  }, 3000)
  return () => clearInterval(interval)
}, [loadAlerts])
```

## Test Coverage

- **Service Tests**: Verify mocked API behavior and event acknowledgment
- **Component Tests**: Confirm rendering, filtering, and selection
- **Selection Stability**: Explicit tests validating selection by eventId persists during reorder
- **Acknowledgment Correctness**: Tests confirming the correct eventId is submitted

## Usage

1. **Select an Alert**: Click a row or its checkbox to select by event ID
2. **Filter**: Use the filter buttons to show only Critical, Elevated, Routine, or All alerts
3. **Acknowledge**: With an alert selected, click "Acknowledge Selected" to open the confirmation dialog
4. **Confirm**: Review the event ID in the dialog and click "Acknowledge" to submit

The alert list refreshes every 3 seconds with simulated priority changes. Your selection remains bound to the same logical alert regardless of reordering.

## License

Internal use only.
