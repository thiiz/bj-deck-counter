/**
 * CardButton Component
 *
 * Displays a single card button with image, handles selection, and shows visual states.
 * Supports keyboard navigation and accessibility features.
 *
 * Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 12.1, 12.2, 12.5
 */

import React from 'react'
import { Badge } from '@/components/ui/badge'
import type { Rank, Suit } from '@/types'

interface CardButtonProps {
    rank: Rank
    suit: Suit
    cardId: string
    timesSelected: number
    maxSelections: number // Based on deck count
    onClick: (cardId: string, rank: Rank, suit: Suit) => void
}

/**
 * Get the visual state of the card based on selection count
 */
function getCardState(
    timesSelected: number,
    maxSelections: number
): 'available' | 'partial' | 'depleted' {
    if (timesSelected === 0) return 'available'
    if (timesSelected >= maxSelections) return 'depleted'
    return 'partial'
}

/**
 * CardButton Component
 * Renders a clickable card with image, visual states, and accessibility support
 */
export const CardButton = React.memo<CardButtonProps>(
    ({ rank, suit, cardId, timesSelected, maxSelections, onClick }) => {
        const state = getCardState(timesSelected, maxSelections)
        const isDepleted = state === 'depleted'
        const isPartial = state === 'partial'
        const remaining = maxSelections - timesSelected

        // Construct image path
        const imagePath = `/decks/${suit}_${rank}.png`

        // Handle click
        const handleClick = React.useCallback(() => {
            if (!isDepleted) {
                onClick(cardId, rank, suit)
            }
        }, [isDepleted, onClick, cardId, rank, suit])

        // Handle keyboard events
        const handleKeyDown = React.useCallback(
            (event: React.KeyboardEvent) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    handleClick()
                }
            },
            [handleClick]
        )

        // Accessibility label
        const ariaLabel = `Select ${rank} of ${suit}${
            isDepleted
                ? ', depleted, cannot select'
                : isPartial
                  ? `, ${remaining} of ${maxSelections} remaining`
                  : `, ${maxSelections} available`
        }`

        // Accessibility description
        const ariaDescription = isDepleted
            ? 'This card has been fully depleted and cannot be selected'
            : timesSelected > 0
              ? `Selected ${timesSelected} time${timesSelected > 1 ? 's' : ''}`
              : 'Not yet selected'

        return (
            <div className="relative">
                <button
                    type="button"
                    onClick={handleClick}
                    onKeyDown={handleKeyDown}
                    disabled={isDepleted}
                    aria-label={ariaLabel}
                    aria-description={ariaDescription}
                    aria-pressed={timesSelected > 0}
                    aria-disabled={isDepleted}
                    tabIndex={isDepleted ? -1 : 0}
                    className={`
          relative
          w-full
          aspect-2/3
          rounded-xl
          overflow-hidden
          border-3
          transition-all
          duration-200
          ease-out
          focus:outline-none
          focus:ring-2
          focus:ring-blue-400
          focus:ring-offset-2
          focus:ring-offset-transparent
          ${
              isDepleted
                  ? 'opacity-30 grayscale cursor-not-allowed border-slate-700 shadow-none'
                  : isPartial
                    ? 'opacity-80 border-slate-500 hover:opacity-100 hover:scale-110 hover:shadow-2xl hover:border-slate-400 active:scale-95 cursor-pointer shadow-lg'
                    : 'opacity-100 border-slate-500 hover:scale-110 hover:shadow-2xl hover:border-slate-400 active:scale-95 cursor-pointer shadow-lg'
          }
        `}
                >
                    {/* Card Image */}
                    <img
                        src={imagePath}
                        alt={`${rank} of ${suit}`}
                        className="w-full h-full object-contain transition-transform duration-200"
                        loading="lazy"
                    />

                    {/* Depletion Indicator Badge */}
                    {isPartial && !isDepleted && (
                        <Badge
                            variant="secondary"
                            className="absolute top-1.5 right-1.5 bg-slate-800/95 text-slate-100 border-slate-600 text-sm px-2 py-1 font-bold shadow-lg backdrop-blur-sm"
                        >
                            {remaining}
                        </Badge>
                    )}
                </button>
            </div>
        )
    }
)

CardButton.displayName = 'CardButton'
