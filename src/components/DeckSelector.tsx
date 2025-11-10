/**
 * DeckSelector Component
 *
 * Allows users to select the number of decks (1-8) in the shoe.
 * Shows a confirmation dialog when changing deck count to warn about reset.
 *
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.5
 */

import React, { useState } from 'react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from './ui/alert-dialog'
import { cn } from '@/lib/utils'

interface DeckSelectorProps {
    /**
     * Current deck count (1-8)
     */
    value: number

    /**
     * Callback when deck count changes
     * @param deckCount - New deck count
     */
    onChange: (deckCount: number) => void
}

/**
 * DeckSelector component for selecting number of decks in the shoe
 */
export const DeckSelector = React.memo<DeckSelectorProps>(
    ({ value, onChange }) => {
        const [pendingDeckCount, setPendingDeckCount] = useState<number | null>(
            null
        )
        const [showConfirmation, setShowConfirmation] = useState(false)

        /**
         * Handle deck button click
         * Shows confirmation dialog if changing from current value
         */
        const handleDeckClick = React.useCallback(
            (deckCount: number) => {
                if (deckCount === value) {
                    // Already selected, no action needed
                    return
                }

                // Store pending deck count and show confirmation
                setPendingDeckCount(deckCount)
                setShowConfirmation(true)
            },
            [value]
        )

        /**
         * Handle confirmation of deck count change
         */
        const handleConfirm = React.useCallback(() => {
            if (pendingDeckCount !== null) {
                onChange(pendingDeckCount)
            }
            setShowConfirmation(false)
            setPendingDeckCount(null)
        }, [pendingDeckCount, onChange])

        /**
         * Handle cancellation of deck count change
         */
        const handleCancel = React.useCallback(() => {
            setShowConfirmation(false)
            setPendingDeckCount(null)
        }, [])

        const deckOptions = [1, 2, 3, 4, 5, 6, 7, 8]

        return (
            <div className="flex flex-col gap-2">
                {/* Label */}
                <label
                    className="text-xs md:text-sm font-medium text-slate-300"
                    id="deck-selector-label"
                >
                    Number of Decks
                </label>

                {/* Deck selection buttons */}
                <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-labelledby="deck-selector-label"
                    aria-describedby="deck-selector-description"
                >
                    {deckOptions.map((deckCount) => {
                        const isSelected = deckCount === value

                        return (
                            <button
                                key={deckCount}
                                type="button"
                                onClick={() => handleDeckClick(deckCount)}
                                aria-label={`Select ${deckCount} deck${deckCount > 1 ? 's' : ''}`}
                                aria-pressed={isSelected}
                                className={cn(
                                    'h-9 w-9 md:h-10 md:w-10 rounded-md text-sm font-semibold transition-all duration-200 ease-out',
                                    'focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900',
                                    'hover:scale-110 active:scale-95',
                                    isSelected
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50 hover:bg-blue-500'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600 shadow-md'
                                )}
                            >
                                {deckCount}
                            </button>
                        )
                    })}
                </div>

                {/* Current selection display */}
                <div
                    className="text-xs text-slate-400"
                    id="deck-selector-description"
                    role="status"
                    aria-live="polite"
                >
                    Currently using{' '}
                    <span className="font-semibold text-blue-400">{value}</span>{' '}
                    deck{value > 1 ? 's' : ''}
                </div>

                {/* Confirmation Dialog */}
                <AlertDialog
                    open={showConfirmation}
                    onOpenChange={setShowConfirmation}
                >
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                Change Deck Count?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Changing the number of decks will reset your
                                current count, card history, and all selections.
                                This action cannot be undone.
                                {pendingDeckCount !== null && (
                                    <span className="mt-2 block font-semibold text-slate-200">
                                        New deck count: {pendingDeckCount} deck
                                        {pendingDeckCount > 1 ? 's' : ''}
                                    </span>
                                )}
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                                Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction onClick={handleConfirm}>
                                Change Deck Count
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        )
    }
)

DeckSelector.displayName = 'DeckSelector'
