/**
 * Action types for state management
 */

import type { AppState } from './state'

/**
 * Action to select a card
 */
export interface SelectCardAction {
    type: 'SELECT_CARD'
    payload: {
        cardId: string
        rank: string
        suit: string
    }
}

/**
 * Action to change the deck count
 */
export interface ChangeDeckCountAction {
    type: 'CHANGE_DECK_COUNT'
    payload: number
}

/**
 * Action to reset the shoe
 */
export interface ResetShoeAction {
    type: 'RESET_SHOE'
}

/**
 * Action to set an error
 */
export interface SetErrorAction {
    type: 'SET_ERROR'
    payload: string | null
}

/**
 * Action to toggle instructions modal
 */
export interface ToggleInstructionsAction {
    type: 'TOGGLE_INSTRUCTIONS'
}

/**
 * Union type of all possible actions
 */
export type AppAction =
    | SelectCardAction
    | ChangeDeckCountAction
    | ResetShoeAction
    | SetErrorAction
    | ToggleInstructionsAction

/**
 * Reducer function type
 */
export type AppReducer = (state: AppState, action: AppAction) => AppState
