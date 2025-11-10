/**
 * CardSelectionGrid Component
 *
 * Displays a 13×4 grid of all 52 card types for selection.
 * Cards are organized by rank (columns) and suit (rows).
 *
 * Requirements: 1.1, 1.2, 8.3
 */

import React from 'react'
import { CardButton } from './CardButton'
import type { Rank, Suit } from '@/types'

interface CardSelectionGridProps {
    deckCount: number
    selectedCards: Map<string, number>
    onCardSelect: (cardId: string, rank: Rank, suit: Suit) => void
}

/**
 * Card ranks in display order: A, 2-10, J, Q, K
 */
const RANKS: Rank[] = [
    'A',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    'J',
    'Q',
    'K'
]

/**
 * Card suits in display order: Spades, Hearts, Diamonds, Clubs
 */
const SUITS: Suit[] = ['spades', 'hearts', 'diamonds', 'clubs']

/**
 * Generate a unique card ID from suit and rank
 */
function getCardId(suit: Suit, rank: Rank): string {
    return `${suit}_${rank}`
}

/**
 * CardSelectionGrid Component
 * Renders a responsive grid of all 52 card buttons
 */
export const CardSelectionGrid = React.memo<CardSelectionGridProps>(
    ({ deckCount, selectedCards, onCardSelect }) => {
        return (
            <div className="w-full">
                {/* Grid container with responsive layout */}
                <div
                    className="
          grid
          gap-1.5
          sm:gap-2
          md:gap-3
          lg:gap-4
          grid-cols-13
          auto-rows-fr
        "
                    role="grid"
                    aria-label="Card selection grid"
                >
                    {/* Iterate through suits (rows) */}
                    {SUITS.map((suit) => (
                        <React.Fragment key={suit}>
                            {/* Iterate through ranks (columns) */}
                            {RANKS.map((rank) => {
                                const cardId = getCardId(suit, rank)
                                const timesSelected =
                                    selectedCards.get(cardId) || 0

                                return (
                                    <div
                                        key={cardId}
                                        role="gridcell"
                                        className="w-full"
                                    >
                                        <CardButton
                                            rank={rank}
                                            suit={suit}
                                            cardId={cardId}
                                            timesSelected={timesSelected}
                                            maxSelections={deckCount}
                                            onClick={onCardSelect}
                                        />
                                    </div>
                                )
                            })}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        )
    }
)

CardSelectionGrid.displayName = 'CardSelectionGrid'
