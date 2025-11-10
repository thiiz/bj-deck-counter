/**
 * Application state type definitions
 */

/**
 * Represents an entry in the card history log
 */
export interface CardHistoryEntry {
    id: string // UUID
    cardId: string // e.g., "spades_A"
    rank: string
    suit: string
    timestamp: number // Unix timestamp in milliseconds
    countValue: -1 | 0 | 1
}

/**
 * Represents an error state in the application
 */
export interface ErrorState {
    message: string
    type: 'card_depleted' | 'calculation_error' | 'validation_error'
    timestamp: number
}

/**
 * Main application state
 */
export interface AppState {
    // Configuration
    deckCount: number // 1-8

    // Counting state
    runningCount: number
    selectedCards: Map<string, number> // cardId -> count of times selected

    // History
    cardHistory: CardHistoryEntry[]

    // UI state
    showInstructions: boolean
    error: ErrorState | null
}
