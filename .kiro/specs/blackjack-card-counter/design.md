# Design Document

## Overview

The Blackjack Card Counter Application is a desktop application built with Tauri v2, React 19, and Tailwind CSS v4. The application provides a manual card counting interface where users select dealt cards from a visual deck representation, view real-time count calculations, receive betting recommendations, and maintain a history of selections. The design emphasizes performance, accessibility, and an intuitive user experience optimized for quick interactions during live gameplay.

### Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Desktop Framework**: Tauri v2
- **Styling**: Tailwind CSS v4 with tailwindcss-animate
- **UI Components**: Radix UI (Tooltip, Slot)
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useReducer, useCallback, useMemo)
- **Validation**: Zod for runtime type checking
- **Build Tool**: Vite 7

### Design Principles

1. **Performance First**: All interactions must complete within 100ms
2. **Accessibility**: Full keyboard navigation and screen reader support
3. **Visual Clarity**: High contrast, clear typography, color-coded feedback
4. **Error Resilience**: Graceful error handling without data loss
5. **Minimal Cognitive Load**: Intuitive interface requiring minimal learning

## Architecture

### Component Hierarchy

```
App
├── AppLayout
│   ├── Header
│   │   ├── Logo
│   │   ├── DeckSelector
│   │   └── HelpButton
│   ├── MainContent
│   │   ├── CountDisplay
│   │   │   ├── RunningCountCard
│   │   │   ├── TrueCountCard
│   │   │   └── DecksRemainingCard
│   │   ├── BettingStrategy
│   │   └── CardSelectionGrid
│   │       └── CardButton (52 instances)
│   └── Sidebar
│       ├── ControlPanel
│       │   └── ResetButton
│       └── CardHistory
│           └── HistoryEntry (scrollable list)
└── InstructionsModal
```

### State Management Architecture

The application uses a centralized state management approach with React's `useReducer` hook for complex state transitions and `useState` for simpler UI state.

#### Core State Structure

```typescript
interface AppState {
    // Configuration
    deckCount: number // 1-8

    // Counting state
    runningCount: number
    selectedCards: Map<string, number> // cardId -> count selected

    // History
    cardHistory: CardHistoryEntry[]

    // UI state
    showInstructions: boolean
    error: string | null
}

interface CardHistoryEntry {
    id: string
    cardId: string
    rank: string
    suit: string
    timestamp: number
    countValue: number // +1, 0, or -1
}
```

#### State Actions

```typescript
type AppAction =
    | {
          type: 'SELECT_CARD'
          payload: { cardId: string; rank: string; suit: string }
      }
    | { type: 'CHANGE_DECK_COUNT'; payload: number }
    | { type: 'RESET_SHOE' }
    | { type: 'SET_ERROR'; payload: string | null }
    | { type: 'TOGGLE_INSTRUCTIONS' }
```

### Data Flow

1. **User Interaction** → Component Event Handler
2. **Event Handler** → Dispatch Action to Reducer
3. **Reducer** → Calculate New State (with validation)
4. **New State** → Re-render Affected Components
5. **Derived Values** → Computed via useMemo hooks

### Performance Optimizations

- **Memoization**: Use `useMemo` for expensive calculations (true count, decks remaining, betting strategy)
- **Callback Stability**: Use `useCallback` for event handlers to prevent unnecessary re-renders
- **Component Splitting**: Separate components to minimize re-render scope
- **Virtual Scrolling**: Implement for card history when entries exceed 50
- **Debouncing**: Not needed due to discrete card selection events

## Components and Interfaces

### 1. AppLayout Component

**Purpose**: Main layout container with responsive grid structure

**Props**: None (uses context or state from parent)

**Layout Structure**:

- Desktop (≥1024px): 3-column grid (sidebar-left, main-content, sidebar-right)
- Tablet (768-1023px): 2-column grid (main-content, sidebar-right)
- Mobile (<768px): Single column stack

**Styling**:

- Background: Gradient from slate-900 to slate-800
- Padding: Responsive (p-4 on mobile, p-6 on desktop)
- Min-height: 100vh

### 2. CountDisplay Component

**Purpose**: Display running count, true count, and decks remaining

**Interface**:

```typescript
interface CountDisplayProps {
    runningCount: number
    trueCount: number
    decksRemaining: number
}
```

**Visual Design**:

- Three card-style containers in a horizontal row
- Each card has:
    - Label (text-sm, text-slate-400)
    - Value (text-4xl, font-bold)
    - Tooltip trigger on hover
- Color coding:
    - Negative counts: text-red-500
    - Zero: text-slate-300
    - Positive counts: text-green-500

**Calculations**:

```typescript
// True Count = Running Count / Decks Remaining (rounded to 1 decimal)
const trueCount =
    decksRemaining > 0
        ? Math.round((runningCount / decksRemaining) * 10) / 10
        : 0

// Decks Remaining = Unselected Cards / 52 (rounded to 1 decimal)
const totalCards = deckCount * 52
const selectedCardsCount = Array.from(selectedCards.values()).reduce(
    (a, b) => a + b,
    0
)
const decksRemaining =
    Math.round(((totalCards - selectedCardsCount) / 52) * 10) / 10
```

### 3. CardSelectionGrid Component

**Purpose**: Visual deck representation for card selection

**Interface**:

```typescript
interface CardSelectionGridProps {
    deckCount: number
    selectedCards: Map<string, number>
    onCardSelect: (cardId: string, rank: string, suit: string) => void
}
```

**Layout**:

- Grid: 13 columns (one per rank) × 4 rows (one per suit)
- Card order: A, 2-10, J, Q, K (left to right)
- Suit order: ♠ Spades, ♥ Hearts, ♦ Diamonds, ♣ Clubs (top to bottom)

**Card Button States**:

1. **Available**: Full opacity, hover effect, cursor pointer
2. **Partially Selected**: Reduced opacity (0.7), badge showing remaining count
3. **Depleted**: Opacity 0.3, grayscale filter, cursor not-allowed, disabled

**Visual Feedback**:

- Hover: Scale 1.05, shadow-lg transition
- Click: Brief scale 0.95 animation (50ms)
- Focus: 2px blue ring for keyboard navigation

**Card Images**:

- Source: `/decks/{suit}_{rank}.png`
- Aspect ratio: Maintained with object-fit: contain
- Loading: Lazy loading with placeholder

### 4. BettingStrategy Component

**Purpose**: Display betting recommendations based on true count

**Interface**:

```typescript
interface BettingStrategyProps {
    trueCount: number
}
```

**Recommendation Logic**:

```typescript
const getBettingRecommendation = (trueCount: number): BettingRecommendation => {
    if (trueCount < 1)
        return { multiplier: '1x', label: 'Minimum Bet', color: 'red' }
    if (trueCount < 2)
        return { multiplier: '2x', label: '2x Minimum', color: 'yellow' }
    if (trueCount < 3)
        return { multiplier: '4x', label: '4x Minimum', color: 'green' }
    return { multiplier: '5x+', label: '5x Minimum or More', color: 'emerald' }
}
```

**Visual Design**:

- Card container with gradient background based on recommendation color
- Large multiplier text (text-3xl)
- Descriptive label (text-lg)
- Tooltip explaining the recommendation logic
- Smooth color transitions (300ms)

### 5. CardHistory Component

**Purpose**: Scrollable log of selected cards

**Interface**:

```typescript
interface CardHistoryProps {
    history: CardHistoryEntry[]
}

interface CardHistoryEntry {
    id: string
    cardId: string
    rank: string
    suit: string
    timestamp: number
    countValue: number
}
```

**Layout**:

- Scrollable container (max-height: 400px)
- Reverse chronological order (newest first)
- Each entry shows:
    - Card icon/image (small, 32×45px)
    - Rank and suit text
    - Count value (+1, 0, -1) with color coding
    - Relative timestamp (e.g., "2s ago")

**Scrolling**:

- Auto-scroll to top on new entry
- Custom scrollbar styling (thin, rounded)
- Smooth scroll behavior

### 6. DeckSelector Component

**Purpose**: Allow user to select number of decks (1-8)

**Interface**:

```typescript
interface DeckSelectorProps {
    value: number
    onChange: (deckCount: number) => void
}
```

**Visual Design**:

- Dropdown or button group with 8 options
- Current selection highlighted
- Confirmation dialog when changing (warns about reset)

### 7. ResetButton Component

**Purpose**: Reset all counts and history

**Interface**:

```typescript
interface ResetButtonProps {
    onReset: () => void
}
```

**Behavior**:

- Confirmation dialog before reset
- Keyboard shortcut: Ctrl/Cmd + R
- Visual: Prominent button with warning color (orange)

### 8. InstructionsModal Component

**Purpose**: Display help and instructions for new users

**Content Sections**:

1. **Hi-Lo Counting System**
    - Cards 2-6: +1
    - Cards 7-9: 0
    - Cards 10-A: -1

2. **How to Use**
    - Select cards as they're dealt
    - Watch the running and true counts
    - Follow betting recommendations

3. **Keyboard Shortcuts**
    - Tab: Navigate cards
    - Enter/Space: Select focused card
    - Ctrl+R: Reset
    - Escape: Close dialogs

**Trigger**:

- Auto-show on first launch (localStorage flag)
- Help button in header
- Keyboard shortcut: F1 or ?

## Data Models

### Card Model

```typescript
interface Card {
    id: string // e.g., "spades_A"
    suit: 'spades' | 'hearts' | 'diamonds' | 'clubs'
    rank:
        | 'A'
        | '2'
        | '3'
        | '4'
        | '5'
        | '6'
        | '7'
        | '8'
        | '9'
        | '10'
        | 'J'
        | 'Q'
        | 'K'
    countValue: -1 | 0 | 1
    imagePath: string
}

// Count value calculation
const getCountValue = (rank: string): number => {
    if (['2', '3', '4', '5', '6'].includes(rank)) return 1
    if (['7', '8', '9'].includes(rank)) return 0
    return -1 // 10, J, Q, K, A
}
```

### Application State Model

```typescript
interface ApplicationState {
    // Configuration
    config: {
        deckCount: number // 1-8
        isFirstLaunch: boolean
    }

    // Counting state
    counting: {
        runningCount: number
        selectedCards: Map<string, number> // cardId -> times selected
    }

    // History
    history: {
        entries: CardHistoryEntry[]
        maxEntries: number // 100
    }

    // UI state
    ui: {
        showInstructions: boolean
        showResetConfirmation: boolean
        error: ErrorState | null
        focusedCardId: string | null
    }
}

interface ErrorState {
    message: string
    type: 'card_depleted' | 'calculation_error' | 'validation_error'
    timestamp: number
}
```

### Validation Schema (Zod)

```typescript
import { z } from 'zod'

const CardIdSchema = z
    .string()
    .regex(/^(spades|hearts|diamonds|clubs)_(A|[2-9]|10|J|Q|K)$/)

const DeckCountSchema = z.number().int().min(1).max(8)

const AppStateSchema = z.object({
    config: z.object({
        deckCount: DeckCountSchema,
        isFirstLaunch: z.boolean()
    }),
    counting: z.object({
        runningCount: z.number().int(),
        selectedCards: z.map(CardIdSchema, z.number().int().min(0))
    }),
    history: z.object({
        entries: z.array(
            z.object({
                id: z.string().uuid(),
                cardId: CardIdSchema,
                rank: z.string(),
                suit: z.string(),
                timestamp: z.number(),
                countValue: z.union([z.literal(-1), z.literal(0), z.literal(1)])
            })
        ),
        maxEntries: z.number().int().positive()
    })
})
```

## Error Handling

### Error Types and Handling Strategies

#### 1. Card Depleted Error

**Trigger**: User attempts to select a card that has been selected `deckCount` times

**Handling**:

```typescript
if (selectedCards.get(cardId) >= deckCount) {
    dispatch({
        type: 'SET_ERROR',
        payload: {
            message: `This card has been depleted. All ${deckCount} copies have been selected.`,
            type: 'card_depleted',
            timestamp: Date.now()
        }
    })
    // Show toast notification for 2 seconds
    // Prevent state update
    return
}
```

**UI Feedback**:

- Toast notification (red, 2s duration)
- Card button remains disabled
- Audio feedback (optional, subtle beep)

#### 2. Calculation Error

**Trigger**: Unexpected error during count calculations

**Handling**:

```typescript
try {
    const trueCount = runningCount / decksRemaining
    if (!isFinite(trueCount)) {
        throw new Error('Invalid true count calculation')
    }
} catch (error) {
    console.error('Calculation error:', error)
    dispatch({
        type: 'SET_ERROR',
        payload: {
            message:
                'An error occurred during calculation. Your data has been preserved.',
            type: 'calculation_error',
            timestamp: Date.now()
        }
    })
    // Use fallback value (0) for display
    // Log error for debugging
}
```

**UI Feedback**:

- Error banner at top of screen
- Preserve all state data
- Offer "Report Issue" button

#### 3. State Validation Error

**Trigger**: Invalid state transition or corrupted state

**Handling**:

```typescript
const validateState = (state: AppState): boolean => {
    try {
        AppStateSchema.parse(state)
        return true
    } catch (error) {
        console.error('State validation failed:', error)
        // Attempt to recover with default state
        return false
    }
}
```

**Recovery Strategy**:

- Attempt to restore from localStorage backup
- If recovery fails, reset to default state
- Notify user of data loss

#### 4. Rapid Click Prevention

**Trigger**: User clicks multiple cards in rapid succession

**Handling**:

```typescript
const [isProcessing, setIsProcessing] = useState(false)

const handleCardSelect = useCallback(
    async (cardId: string) => {
        if (isProcessing) {
            // Queue the selection or ignore
            return
        }

        setIsProcessing(true)
        try {
            // Process selection
            dispatch({ type: 'SELECT_CARD', payload: { cardId, rank, suit } })
        } finally {
            // Use setTimeout to ensure minimum processing time
            setTimeout(() => setIsProcessing(false), 50)
        }
    },
    [isProcessing]
)
```

### Error Display Component

```typescript
interface ErrorToastProps {
    error: ErrorState | null
    onDismiss: () => void
}

// Auto-dismiss after 2 seconds
// Manual dismiss with X button
// Slide-in animation from top
```

## Testing Strategy

### Unit Testing

**Framework**: Vitest with React Testing Library

**Test Coverage Areas**:

1. **State Reducer Tests**
    - Test all action types
    - Verify state immutability
    - Test edge cases (depleted cards, invalid actions)
    - Test state validation

2. **Calculation Functions**
    - `getCountValue(rank)`: Test all ranks
    - `calculateTrueCount(running, remaining)`: Test division, rounding, edge cases
    - `calculateDecksRemaining(selected, total)`: Test accuracy
    - `getBettingRecommendation(trueCount)`: Test all thresholds

3. **Component Unit Tests**
    - CountDisplay: Verify correct rendering of values and colors
    - CardButton: Test click handling, disabled states, visual feedback
    - BettingStrategy: Test recommendation display for various counts
    - CardHistory: Test entry rendering, scrolling behavior

**Example Test**:

```typescript
describe('Card Selection Reducer', () => {
    it('should increment running count by 1 when selecting a low card', () => {
        const initialState = { runningCount: 0, selectedCards: new Map() }
        const action = {
            type: 'SELECT_CARD',
            payload: { cardId: 'spades_5', rank: '5', suit: 'spades' }
        }
        const newState = appReducer(initialState, action)
        expect(newState.runningCount).toBe(1)
    })

    it('should prevent selecting a depleted card', () => {
        const initialState = {
            deckCount: 2,
            runningCount: 0,
            selectedCards: new Map([['spades_A', 2]])
        }
        const action = {
            type: 'SELECT_CARD',
            payload: { cardId: 'spades_A', rank: 'A', suit: 'spades' }
        }
        const newState = appReducer(initialState, action)
        expect(newState.selectedCards.get('spades_A')).toBe(2) // Unchanged
        expect(newState.error).toBeTruthy()
    })
})
```

### Integration Testing

**Test Scenarios**:

1. **Complete Shoe Workflow**
    - Start application
    - Select deck count
    - Select multiple cards
    - Verify running count, true count, decks remaining
    - Check betting recommendations
    - Verify history log
    - Reset and verify clean state

2. **Deck Count Change**
    - Select cards
    - Change deck count
    - Verify reset behavior
    - Verify confirmation dialog

3. **Error Handling Flow**
    - Attempt to select depleted card
    - Verify error message
    - Verify state preservation
    - Dismiss error
    - Continue normal operation

4. **Keyboard Navigation**
    - Tab through all interactive elements
    - Select cards with keyboard
    - Trigger reset with keyboard
    - Open/close instructions with keyboard

### Accessibility Testing

**Tools**: axe-core, NVDA/JAWS screen readers

**Test Checklist**:

- [ ] All interactive elements have accessible names
- [ ] Focus indicators are visible (2px minimum)
- [ ] Color is not the only means of conveying information
- [ ] Contrast ratios meet WCAG AA standards (4.5:1)
- [ ] Keyboard navigation works for all features
- [ ] Screen reader announces count changes
- [ ] ARIA labels are present and accurate
- [ ] Modal dialogs trap focus appropriately

### Performance Testing

**Metrics to Measure**:

- Time to interactive (TTI): < 2 seconds
- Card selection latency: < 100ms
- Memory usage: < 150MB
- CPU usage (idle): < 5%
- Frame rate during interactions: ≥ 30 FPS

**Testing Tools**:

- Chrome DevTools Performance tab
- React DevTools Profiler
- Lighthouse performance audit

**Load Testing**:

- Select 416 cards (8 decks) and verify performance
- Rapid card selection (10 cards/second)
- History log with 100+ entries

### Manual Testing Checklist

- [ ] Visual appearance matches design specifications
- [ ] All tooltips display correctly
- [ ] Animations are smooth and performant
- [ ] Error messages are clear and helpful
- [ ] Instructions are comprehensive and accurate
- [ ] Responsive layout works on various screen sizes
- [ ] Color coding is intuitive and consistent
- [ ] Card images load correctly
- [ ] Reset confirmation prevents accidental resets
- [ ] First-launch instructions appear correctly

## Implementation Notes

### Performance Considerations

1. **Memoization Strategy**
    - Memoize expensive calculations (true count, decks remaining)
    - Memoize card grid to prevent unnecessary re-renders
    - Use React.memo for pure components (CardButton, HistoryEntry)

2. **Event Handler Optimization**
    - Use event delegation for card grid (single handler for all cards)
    - Debounce/throttle not needed (discrete events)
    - Prevent default on keyboard events to avoid conflicts

3. **State Updates**
    - Batch state updates when possible
    - Use functional updates for state dependent on previous state
    - Avoid deep object nesting (use flat structure)

### Accessibility Implementation

1. **ARIA Attributes**

    ```typescript
    <button
      role="button"
      aria-label={`Select ${rank} of ${suit}`}
      aria-pressed={isSelected}
      aria-disabled={isDepleted}
      tabIndex={isDepleted ? -1 : 0}
    >
    ```

2. **Keyboard Shortcuts**
    - Implement global keyboard event listener
    - Use `event.key` for cross-browser compatibility
    - Prevent conflicts with browser shortcuts

3. **Screen Reader Announcements**
    - Use ARIA live regions for count updates
    - Announce betting recommendations
    - Announce errors and confirmations

### Styling Approach

1. **Tailwind CSS Utilities**
    - Use utility classes for rapid development
    - Create custom classes for repeated patterns
    - Use CSS variables for theme colors

2. **Responsive Design**

    ```typescript
    // Mobile-first approach
    className = 'grid grid-cols-4 md:grid-cols-8 lg:grid-cols-13 gap-2'
    ```

3. **Dark Theme**
    - Default to dark theme (better for extended use)
    - Use slate color palette for backgrounds
    - High contrast for text and interactive elements

### State Persistence

**LocalStorage Strategy**:

- Save state on every update (debounced to 500ms)
- Restore state on application launch
- Clear state on reset
- Store first-launch flag

```typescript
const STORAGE_KEY = 'blackjack-counter-state'

const saveState = debounce((state: AppState) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
        console.error('Failed to save state:', error)
    }
}, 500)

const loadState = (): AppState | null => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? JSON.parse(saved) : null
    } catch (error) {
        console.error('Failed to load state:', error)
        return null
    }
}
```

### Tauri Integration

**Window Configuration** (tauri.conf.json):

```json
{
    "windows": [
        {
            "title": "Blackjack Card Counter",
            "width": 1200,
            "height": 800,
            "minWidth": 768,
            "minHeight": 600,
            "resizable": true,
            "fullscreen": false
        }
    ]
}
```

**No Backend Commands Needed**:

- All logic runs in frontend
- No file system access required
- No external API calls

## Diagrams

### State Flow Diagram

```mermaid
graph TD
    A[User Clicks Card] --> B{Card Depleted?}
    B -->|Yes| C[Show Error Toast]
    B -->|No| D[Dispatch SELECT_CARD]
    D --> E[Update selectedCards Map]
    E --> F[Calculate Count Value]
    F --> G[Update Running Count]
    G --> H[Add to History]
    H --> I[Trigger Re-render]
    I --> J[Recalculate True Count]
    I --> K[Recalculate Decks Remaining]
    I --> L[Update Betting Strategy]
    J --> M[Update Display]
    K --> M
    L --> M
```

### Component Interaction Diagram

```mermaid
graph LR
    A[App] --> B[AppLayout]
    B --> C[CountDisplay]
    B --> D[CardSelectionGrid]
    B --> E[BettingStrategy]
    B --> F[CardHistory]
    B --> G[ControlPanel]

    D --> H[CardButton x52]
    F --> I[HistoryEntry xN]

    H -.Click.-> A
    G -.Reset.-> A
    C -.Tooltip.-> J[Tooltip Component]
    E -.Tooltip.-> J
```

### Data Flow Architecture

```mermaid
sequenceDiagram
    participant User
    participant CardButton
    participant EventHandler
    participant Reducer
    participant State
    participant Components

    User->>CardButton: Click
    CardButton->>EventHandler: onCardSelect(cardId)
    EventHandler->>Reducer: dispatch(SELECT_CARD)
    Reducer->>Reducer: Validate action
    Reducer->>State: Update state
    State->>Components: Trigger re-render
    Components->>Components: Recalculate derived values
    Components->>User: Display updated UI
```

## Design Decisions and Rationales

### 1. Why useReducer instead of useState?

**Decision**: Use `useReducer` for core application state

**Rationale**:

- Complex state transitions with multiple related values
- Easier to test reducer functions in isolation
- Centralized state logic improves maintainability
- Better performance for frequent updates
- Easier to implement undo/redo if needed in future

### 2. Why Map for selectedCards instead of Object?

**Decision**: Use `Map<string, number>` for tracking selected cards

**Rationale**:

- Better performance for frequent lookups and updates
- Cleaner API (get, set, has methods)
- Preserves insertion order (useful for debugging)
- Type-safe keys with TypeScript
- Easier to iterate over entries

### 3. Why not use a state management library (Redux, Zustand)?

**Decision**: Use React's built-in state management

**Rationale**:

- Application state is relatively simple
- No need for global state across multiple routes
- Reduces bundle size and complexity
- Faster development without additional abstractions
- Built-in hooks are sufficient for this use case

### 4. Why manual card selection instead of OCR/camera?

**Decision**: Require manual card selection via UI

**Rationale**:

- Meets requirement for manual counting practice
- More reliable than OCR in various lighting conditions
- No privacy concerns with camera access
- Simpler implementation and testing
- Works in all environments (no camera required)

### 5. Why dark theme by default?

**Decision**: Use dark theme as the primary design

**Rationale**:

- Reduces eye strain during extended use
- Common preference for utility applications
- Better for use in casino environments (less conspicuous)
- Easier to implement high contrast
- Modern aesthetic

### 6. Why limit history to 100 entries?

**Decision**: Cap history at 100 entries with scrolling

**Rationale**:

- Prevents memory bloat during long sessions
- 100 entries covers ~2 shoes (8 decks)
- Sufficient for error checking and verification
- Maintains performance with large datasets
- Can be increased if needed without architectural changes

### 7. Why confirmation dialog for deck count change?

**Decision**: Show confirmation when changing deck count

**Rationale**:

- Prevents accidental resets mid-shoe
- Makes consequences clear to user
- Aligns with requirement for error prevention
- Standard UX pattern for destructive actions
- Minimal friction for intentional changes
