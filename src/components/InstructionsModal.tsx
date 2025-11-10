/**
 * InstructionsModal component
 * Displays help and instructions for the blackjack card counter application
 * Auto-shows on first launch and can be triggered via help button or keyboard shortcut (F1 or ?)
 */

import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from './ui/dialog'

interface InstructionsModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

const FIRST_LAUNCH_KEY = 'blackjack-counter-first-launch'

export const InstructionsModal = React.memo<InstructionsModalProps>(
    ({ open, onOpenChange }) => {
        return (
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent
                    className="max-w-3xl max-h-[85vh] overflow-y-auto"
                    aria-describedby="instructions-description"
                >
                    <DialogHeader>
                        <DialogTitle>
                            Blackjack Card Counter - Instructions
                        </DialogTitle>
                        <DialogDescription id="instructions-description">
                            Learn how to use the Hi-Lo counting system and
                            navigate the application
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 text-slate-300">
                        {/* Hi-Lo Counting System Section */}
                        <section>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Hi-Lo Counting System
                            </h3>
                            <p className="text-sm text-slate-400 mb-4">
                                The Hi-Lo system assigns values to cards to
                                track the ratio of high to low cards remaining
                                in the deck.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="text-green-500 text-2xl font-bold mb-2">
                                        +1
                                    </div>
                                    <div className="text-sm font-medium text-white mb-1">
                                        Low Cards
                                    </div>
                                    <div className="text-slate-400 text-sm">
                                        2, 3, 4, 5, 6
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">
                                        These cards favor the dealer, so we
                                        count them as positive
                                    </p>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="text-slate-400 text-2xl font-bold mb-2">
                                        0
                                    </div>
                                    <div className="text-sm font-medium text-white mb-1">
                                        Neutral Cards
                                    </div>
                                    <div className="text-slate-400 text-sm">
                                        7, 8, 9
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">
                                        These cards have minimal impact on the
                                        count
                                    </p>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="text-red-500 text-2xl font-bold mb-2">
                                        -1
                                    </div>
                                    <div className="text-sm font-medium text-white mb-1">
                                        High Cards
                                    </div>
                                    <div className="text-slate-400 text-sm">
                                        10, J, Q, K, A
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">
                                        These cards favor the player, so we
                                        count them as negative
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* How to Use Section */}
                        <section>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                How to Use
                            </h3>
                            <ol className="space-y-3 list-decimal list-inside">
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Select Deck Count:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Choose the number of decks in the shoe
                                        (1-8) using the deck selector.
                                    </span>
                                </li>
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Track Cards:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Click on each card as it's dealt during
                                        gameplay. The running count updates
                                        automatically.
                                    </span>
                                </li>
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Monitor Counts:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Watch the Running Count (cumulative
                                        total) and True Count (adjusted for
                                        remaining decks).
                                    </span>
                                </li>
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Follow Betting Strategy:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Use the betting recommendation based on
                                        the true count to optimize your bets.
                                    </span>
                                </li>
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Review History:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Check the card history log to verify
                                        your selections and identify any
                                        mistakes.
                                    </span>
                                </li>
                                <li className="text-sm">
                                    <span className="font-medium text-white">
                                        Reset for New Shoe:
                                    </span>
                                    <span className="text-slate-400">
                                        {' '}
                                        Click the reset button when starting a
                                        new shoe to clear all counts and
                                        history.
                                    </span>
                                </li>
                            </ol>
                        </section>

                        {/* Understanding the Counts Section */}
                        <section>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Understanding the Counts
                            </h3>
                            <div className="space-y-3">
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="font-medium text-white mb-1">
                                        Running Count
                                    </div>
                                    <p className="text-sm text-slate-400">
                                        The cumulative total of all card values
                                        selected. A positive count indicates
                                        more low cards have been dealt, favoring
                                        the player. A negative count means more
                                        high cards have been dealt.
                                    </p>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="font-medium text-white mb-1">
                                        True Count
                                    </div>
                                    <p className="text-sm text-slate-400">
                                        The running count divided by the number
                                        of decks remaining. This normalizes the
                                        count across different deck
                                        configurations and provides a more
                                        accurate measure of the player's
                                        advantage.
                                    </p>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                                    <div className="font-medium text-white mb-1">
                                        Decks Remaining
                                    </div>
                                    <p className="text-sm text-slate-400">
                                        Calculated by dividing the number of
                                        unselected cards by 52. This helps you
                                        understand how deep into the shoe you
                                        are and affects the true count
                                        calculation.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Betting Strategy Section */}
                        <section>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Betting Strategy
                            </h3>
                            <p className="text-sm text-slate-400 mb-4">
                                Adjust your bet size based on the true count to
                                maximize advantage when the count is favorable:
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-32 font-medium text-white">
                                        True Count &lt; 1:
                                    </div>
                                    <div className="flex-1 text-slate-400">
                                        Minimum Bet (house advantage)
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-32 font-medium text-white">
                                        True Count 1-2:
                                    </div>
                                    <div className="flex-1 text-slate-400">
                                        2x Minimum (slight player advantage)
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-32 font-medium text-white">
                                        True Count 2-3:
                                    </div>
                                    <div className="flex-1 text-slate-400">
                                        4x Minimum (good player advantage)
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-32 font-medium text-white">
                                        True Count &gt; 3:
                                    </div>
                                    <div className="flex-1 text-slate-400">
                                        5x Minimum or More (strong player
                                        advantage)
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Keyboard Shortcuts Section */}
                        <section>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Keyboard Shortcuts
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="flex items-center gap-3 text-sm">
                                    <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono text-xs">
                                        Tab
                                    </kbd>
                                    <span className="text-slate-400">
                                        Navigate between cards
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono text-xs">
                                        Enter / Space
                                    </kbd>
                                    <span className="text-slate-400">
                                        Select focused card
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono text-xs">
                                        Ctrl + R
                                    </kbd>
                                    <span className="text-slate-400">
                                        Reset shoe
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono text-xs">
                                        F1 / ?
                                    </kbd>
                                    <span className="text-slate-400">
                                        Open this help dialog
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 font-mono text-xs">
                                        Escape
                                    </kbd>
                                    <span className="text-slate-400">
                                        Close dialogs
                                    </span>
                                </div>
                            </div>
                        </section>

                        {/* Tips Section */}
                        <section className="bg-blue-950/30 border border-blue-900/50 rounded-lg p-4">
                            <h3 className="text-lg font-semibold text-blue-400 mb-2">
                                💡 Tips
                            </h3>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li>
                                    • Practice counting with a single deck first
                                    before moving to multiple decks
                                </li>
                                <li>
                                    • Hover over count displays for detailed
                                    explanations of calculations
                                </li>
                                <li>
                                    • Use the card history to verify your
                                    selections and catch mistakes
                                </li>
                                <li>
                                    • The true count is more important than the
                                    running count for betting decisions
                                </li>
                                <li>
                                    • Card depletion indicators show when all
                                    copies of a card have been selected
                                </li>
                            </ul>
                        </section>
                    </div>
                </DialogContent>
            </Dialog>
        )
    }
)

InstructionsModal.displayName = 'InstructionsModal'

/**
 * Hook to manage instructions modal state and first launch detection
 */
export function useInstructionsModal() {
    const [open, setOpen] = useState(false)

    // Check for first launch and auto-show instructions
    useEffect(() => {
        const isFirstLaunch = localStorage.getItem(FIRST_LAUNCH_KEY) === null
        if (isFirstLaunch) {
            setOpen(true)
            localStorage.setItem(FIRST_LAUNCH_KEY, 'false')
        }
    }, [])

    // Listen for keyboard shortcuts (F1 or ?)
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                event.key === 'F1' ||
                (event.key === '?' && !event.ctrlKey && !event.metaKey)
            ) {
                event.preventDefault()
                setOpen(true)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return { open, setOpen }
}
