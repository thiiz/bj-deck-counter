/**
 * Main application reducer for state management
 * Handles all state transitions for the Blackjack Card Counter
 */

import type { AppState, AppAction, CardHistoryEntry } from '../types'
import { getCountValue } from '../utils'
import {
    AppStateSchema,
    CardIdSchema,
    DeckCountSchema,
    RankSchema
} from '../schemas'

/**
 * Generate a simple UUID v4
 */
function generateId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0
        const v = c === 'x' ? r : (r & 0x3) | 0x8
        return v.toString(16)
    })
}

/**
 * Validate state using Zod schema
 * Returns true if valid, false otherwise
 */
function validateState(state: AppState): boolean {
    try {
        AppStateSchema.parse(state)
        return true
    } catch (error) {
        console.error('State validation failed:', error)
        return false
    }
}

/**
 * Main reducer function handling all application state transitions
 *
 * @param state - Current application state
 * @param action - Action to process
 * @returns New application state
 */
export function appReducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case 'SELECT_CARD': {
            try {
                const { cardId, rank, suit } = action.payload

                // Validate card ID format
                const cardIdValidation = CardIdSchema.safeParse(cardId)
                if (!cardIdValidation.success) {
                    return {
                        ...state,
                        error: {
                            message: 'Invalid card ID format.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                // Validate rank
                const rankValidation = RankSchema.safeParse(rank)
                if (!rankValidation.success) {
                    return {
                        ...state,
                        error: {
                            message: 'Invalid card rank.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                // Get current selection count for this card
                const currentCount = state.selectedCards.get(cardId) || 0

                // Validate: Check if card is depleted
                if (currentCount >= state.deckCount) {
                    return {
                        ...state,
                        error: {
                            message: `This card has been depleted. All ${state.deckCount} ${rank} of ${suit} have been selected.`,
                            type: 'card_depleted',
                            timestamp: Date.now()
                        }
                    }
                }

                // Calculate count value for this card with error handling
                let countValue: -1 | 0 | 1
                try {
                    countValue = getCountValue(rank as any)
                } catch (error) {
                    console.error('Error calculating count value:', error)
                    return {
                        ...state,
                        error: {
                            message:
                                'An error occurred during count calculation. Your data has been preserved.',
                            type: 'calculation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                // Create new selectedCards map with updated count
                const newSelectedCards = new Map(state.selectedCards)
                newSelectedCards.set(cardId, currentCount + 1)

                // Create history entry
                const historyEntry: CardHistoryEntry = {
                    id: generateId(),
                    cardId,
                    rank,
                    suit,
                    timestamp: Date.now(),
                    countValue
                }

                // Calculate new running count
                const newRunningCount = state.runningCount + countValue

                // Create new state
                const newState: AppState = {
                    ...state,
                    runningCount: newRunningCount,
                    selectedCards: newSelectedCards,
                    cardHistory: [historyEntry, ...state.cardHistory], // Prepend to show newest first
                    error: null // Clear any previous errors
                }

                // Validate new state before returning
                if (!validateState(newState)) {
                    console.error(
                        'New state failed validation, preserving old state'
                    )
                    return {
                        ...state,
                        error: {
                            message:
                                'State validation failed. Your data has been preserved.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                return newState
            } catch (error) {
                // Catch any unexpected errors and preserve state
                console.error('Unexpected error in SELECT_CARD:', error)
                return {
                    ...state,
                    error: {
                        message:
                            'An unexpected error occurred. Your data has been preserved.',
                        type: 'calculation_error',
                        timestamp: Date.now()
                    }
                }
            }
        }

        case 'CHANGE_DECK_COUNT': {
            try {
                const newDeckCount = action.payload

                // Validate deck count using Zod schema
                const validation = DeckCountSchema.safeParse(newDeckCount)
                if (!validation.success) {
                    return {
                        ...state,
                        error: {
                            message: 'Deck count must be between 1 and 8.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                // Create new state with reset counting values
                const newState: AppState = {
                    ...state,
                    deckCount: newDeckCount,
                    runningCount: 0,
                    selectedCards: new Map(),
                    cardHistory: [],
                    error: null
                }

                // Validate new state
                if (!validateState(newState)) {
                    console.error(
                        'New state failed validation after deck count change'
                    )
                    return {
                        ...state,
                        error: {
                            message:
                                'Failed to change deck count. Your data has been preserved.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                return newState
            } catch (error) {
                console.error('Unexpected error in CHANGE_DECK_COUNT:', error)
                return {
                    ...state,
                    error: {
                        message:
                            'An unexpected error occurred. Your data has been preserved.',
                        type: 'calculation_error',
                        timestamp: Date.now()
                    }
                }
            }
        }

        case 'RESET_SHOE': {
            try {
                // Create new state with reset counting values
                const newState: AppState = {
                    ...state,
                    runningCount: 0,
                    selectedCards: new Map(),
                    cardHistory: [],
                    error: null
                }

                // Validate new state
                if (!validateState(newState)) {
                    console.error('New state failed validation after reset')
                    return {
                        ...state,
                        error: {
                            message:
                                'Failed to reset shoe. Your data has been preserved.',
                            type: 'validation_error',
                            timestamp: Date.now()
                        }
                    }
                }

                return newState
            } catch (error) {
                console.error('Unexpected error in RESET_SHOE:', error)
                return {
                    ...state,
                    error: {
                        message:
                            'An unexpected error occurred during reset. Your data has been preserved.',
                        type: 'calculation_error',
                        timestamp: Date.now()
                    }
                }
            }
        }

        case 'SET_ERROR': {
            // Set or clear error state
            if (action.payload === null) {
                return {
                    ...state,
                    error: null
                }
            }

            return {
                ...state,
                error: {
                    message: action.payload,
                    type: 'validation_error',
                    timestamp: Date.now()
                }
            }
        }

        case 'TOGGLE_INSTRUCTIONS': {
            // Toggle instructions modal visibility
            return {
                ...state,
                showInstructions: !state.showInstructions
            }
        }

        default:
            // Return state unchanged for unknown actions
            return state
    }
}

/**
 * Initial state factory function
 * Creates the default application state
 *
 * @param deckCount - Initial deck count (default: 6)
 * @returns Initial application state
 */
export function createInitialState(deckCount: number = 6): AppState {
    return {
        deckCount,
        runningCount: 0,
        selectedCards: new Map(),
        cardHistory: [],
        showInstructions: false,
        error: null
    }
}
