/**
 * Utility functions for card counting logic
 */

import type { Rank } from '../types/card'

/**
 * Get the Hi-Lo count value for a given card rank
 * - Cards 2-6: +1
 * - Cards 7-9: 0
 * - Cards 10-A: -1
 *
 * @param rank - The card rank
 * @returns The count value (-1, 0, or 1)
 */
export function getCountValue(rank: Rank): -1 | 0 | 1 {
    // Low cards (2-6) are favorable to the player when removed
    if (['2', '3', '4', '5', '6'].includes(rank)) {
        return 1
    }

    // Neutral cards (7-9) don't affect the count
    if (['7', '8', '9'].includes(rank)) {
        return 0
    }

    // High cards (10, J, Q, K, A) are unfavorable when removed
    return -1
}

/**
 * Calculate the true count by dividing the running count by decks remaining
 * The true count normalizes the running count based on how many cards are left
 *
 * @param runningCount - The current running count
 * @param decksRemaining - The number of decks remaining in the shoe
 * @returns The true count rounded to one decimal place
 * @throws Error if calculation results in invalid value
 */
export function calculateTrueCount(
    runningCount: number,
    decksRemaining: number
): number {
    try {
        // Validate inputs
        if (!isFinite(runningCount) || !isFinite(decksRemaining)) {
            throw new Error(
                'Invalid input: runningCount and decksRemaining must be finite numbers'
            )
        }

        // Avoid division by zero
        if (decksRemaining <= 0) {
            return 0
        }

        const trueCount = runningCount / decksRemaining

        // Validate result
        if (!isFinite(trueCount)) {
            throw new Error('True count calculation resulted in invalid value')
        }

        // Round to one decimal place
        const rounded = Math.round(trueCount * 10) / 10

        // Final validation
        if (!isFinite(rounded)) {
            throw new Error('Rounding resulted in invalid value')
        }

        return rounded
    } catch (error) {
        console.error('Error calculating true count:', error)
        // Return safe fallback value
        return 0
    }
}

/**
 * Calculate the number of decks remaining in the shoe
 * Based on the number of cards that have been selected
 *
 * @param selectedCardsCount - Total number of cards selected
 * @param deckCount - Total number of decks in the shoe
 * @returns The number of decks remaining, rounded to one decimal place
 * @throws Error if calculation results in invalid value
 */
export function calculateDecksRemaining(
    selectedCardsCount: number,
    deckCount: number
): number {
    try {
        // Validate inputs
        if (!isFinite(selectedCardsCount) || !isFinite(deckCount)) {
            throw new Error(
                'Invalid input: selectedCardsCount and deckCount must be finite numbers'
            )
        }

        if (selectedCardsCount < 0) {
            throw new Error('selectedCardsCount cannot be negative')
        }

        if (deckCount < 1 || deckCount > 8) {
            throw new Error('deckCount must be between 1 and 8')
        }

        const totalCards = deckCount * 52
        const remainingCards = Math.max(0, totalCards - selectedCardsCount)

        // Calculate decks remaining
        const decksRemaining = remainingCards / 52

        // Validate result
        if (!isFinite(decksRemaining) || decksRemaining < 0) {
            throw new Error(
                'Decks remaining calculation resulted in invalid value'
            )
        }

        // Round to one decimal place
        const rounded = Math.round(decksRemaining * 10) / 10

        // Final validation
        if (!isFinite(rounded)) {
            throw new Error('Rounding resulted in invalid value')
        }

        return rounded
    } catch (error) {
        console.error('Error calculating decks remaining:', error)
        // Return safe fallback value
        return deckCount
    }
}

/**
 * Get the total count of selected cards from the selectedCards map
 *
 * @param selectedCards - Map of card IDs to selection counts
 * @returns Total number of cards selected
 * @throws Error if calculation fails
 */
export function getTotalSelectedCards(
    selectedCards: Map<string, number>
): number {
    try {
        if (!selectedCards || !(selectedCards instanceof Map)) {
            throw new Error('Invalid input: selectedCards must be a Map')
        }

        const total = Array.from(selectedCards.values()).reduce(
            (sum, count) => {
                if (!isFinite(count) || count < 0) {
                    throw new Error('Invalid card count value')
                }
                return sum + count
            },
            0
        )

        if (!isFinite(total) || total < 0) {
            throw new Error(
                'Total selected cards calculation resulted in invalid value'
            )
        }

        return total
    } catch (error) {
        console.error('Error calculating total selected cards:', error)
        // Return safe fallback value
        return 0
    }
}
