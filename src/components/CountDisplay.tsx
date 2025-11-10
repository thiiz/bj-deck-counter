/**
 * CountDisplay Component
 *
 * Displays the running count, true count, and decks remaining in a card-style layout.
 * Each count is color-coded and includes tooltips for user guidance.
 *
 * Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 4.2, 4.3, 4.4, 9.2, 9.3
 */

import React from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from '@/components/ui/tooltip'
import {
    calculateTrueCount,
    calculateDecksRemaining
} from '@/utils/cardCounting'

interface CountDisplayProps {
    runningCount: number
    deckCount: number
    selectedCardsCount: number
}

/**
 * Get color class based on count value
 * - Negative: red
 * - Zero: gray
 * - Positive: green
 */
function getCountColor(count: number): string {
    if (count < 0) return 'text-red-500'
    if (count === 0) return 'text-slate-300'
    return 'text-green-500'
}

/**
 * RunningCountCard Sub-component
 * Displays the running count with color coding
 */
const RunningCountCard = React.memo<{ runningCount: number }>(
    ({ runningCount }) => {
        const colorClass = getCountColor(runningCount)

        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div
                            className="flex flex-col items-center justify-center rounded-xl bg-slate-900/60 backdrop-blur-md p-5 md:p-7 shadow-xl border border-slate-700/50 hover:border-slate-600/70 hover:shadow-2xl hover:scale-[1.03] transition-all duration-200 ease-out"
                            role="region"
                            aria-label="Running count display"
                            tabIndex={0}
                        >
                            <span
                                className="text-sm md:text-base text-slate-300 mb-3 font-semibold tracking-wide"
                                id="running-count-label"
                            >
                                Running Count
                            </span>
                            <span
                                className={`text-4xl md:text-5xl font-bold ${colorClass} transition-colors duration-300`}
                                aria-labelledby="running-count-label"
                                aria-describedby="running-count-value"
                            >
                                <span
                                    id="running-count-value"
                                    className="sr-only"
                                >
                                    {runningCount > 0
                                        ? 'Positive '
                                        : runningCount < 0
                                          ? 'Negative '
                                          : 'Neutral '}
                                    {Math.abs(runningCount)}
                                </span>
                                <span aria-hidden="true">
                                    {runningCount > 0 ? '+' : ''}
                                    {runningCount}
                                </span>
                            </span>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="max-w-xs">
                            The running count is the cumulative total using the
                            Hi-Lo system. Cards 2-6 add +1, cards 7-9 add 0, and
                            cards 10-A add -1.
                        </p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }
)

RunningCountCard.displayName = 'RunningCountCard'

/**
 * TrueCountCard Sub-component
 * Displays the true count with calculation and formatting
 */
const TrueCountCard = React.memo<{
    runningCount: number
    decksRemaining: number
}>(({ runningCount, decksRemaining }) => {
    const trueCount = calculateTrueCount(runningCount, decksRemaining)
    const colorClass = getCountColor(trueCount)

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className="flex flex-col items-center justify-center rounded-xl bg-slate-900/60 backdrop-blur-md p-5 md:p-7 shadow-xl border border-slate-700/50 hover:border-slate-600/70 hover:shadow-2xl hover:scale-[1.03] transition-all duration-200 ease-out"
                        role="region"
                        aria-label="True count display"
                        tabIndex={0}
                    >
                        <span
                            className="text-sm md:text-base text-slate-300 mb-3 font-semibold tracking-wide"
                            id="true-count-label"
                        >
                            True Count
                        </span>
                        <span
                            className={`text-4xl md:text-5xl font-bold ${colorClass} transition-colors duration-300`}
                            aria-labelledby="true-count-label"
                            aria-describedby="true-count-value"
                        >
                            <span id="true-count-value" className="sr-only">
                                {trueCount > 0
                                    ? 'Positive '
                                    : trueCount < 0
                                      ? 'Negative '
                                      : 'Neutral '}
                                {Math.abs(trueCount).toFixed(1)}
                            </span>
                            <span aria-hidden="true">
                                {trueCount > 0 ? '+' : ''}
                                {trueCount.toFixed(1)}
                            </span>
                        </span>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="max-w-xs">
                        The true count normalizes the running count by dividing
                        it by the number of decks remaining. This gives a more
                        accurate measure of the deck's favorability.
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
})

TrueCountCard.displayName = 'TrueCountCard'

/**
 * DecksRemainingCard Sub-component
 * Displays decks remaining with precision formatting
 */
const DecksRemainingCard = React.memo<{
    deckCount: number
    selectedCardsCount: number
}>(({ deckCount, selectedCardsCount }) => {
    const decksRemaining = calculateDecksRemaining(
        selectedCardsCount,
        deckCount
    )

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className="flex flex-col items-center justify-center rounded-xl bg-slate-900/60 backdrop-blur-md p-5 md:p-7 shadow-xl border border-slate-700/50 hover:border-slate-600/70 hover:shadow-2xl hover:scale-[1.03] transition-all duration-200 ease-out"
                        role="region"
                        aria-label="Decks remaining display"
                        tabIndex={0}
                    >
                        <span
                            className="text-sm md:text-base text-slate-300 mb-3 font-semibold tracking-wide"
                            id="decks-remaining-label"
                        >
                            Decks Remaining
                        </span>
                        <span
                            className="text-4xl md:text-5xl font-bold text-slate-300 transition-colors duration-300"
                            aria-labelledby="decks-remaining-label"
                            aria-describedby="decks-remaining-value"
                        >
                            <span
                                id="decks-remaining-value"
                                className="sr-only"
                            >
                                {decksRemaining.toFixed(1)} decks
                            </span>
                            <span aria-hidden="true">
                                {decksRemaining.toFixed(1)}
                            </span>
                        </span>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="max-w-xs">
                        The number of decks remaining in the shoe, calculated by
                        dividing the number of unselected cards by 52.
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
})

DecksRemainingCard.displayName = 'DecksRemainingCard'

/**
 * CountDisplay Component
 * Main component that combines all three count displays
 */
export const CountDisplay = React.memo<CountDisplayProps>(
    ({ runningCount, deckCount, selectedCardsCount }) => {
        // Calculate decks remaining for true count calculation
        const decksRemaining = React.useMemo(
            () => calculateDecksRemaining(selectedCardsCount, deckCount),
            [selectedCardsCount, deckCount]
        )

        // Calculate true count for screen reader announcement
        const trueCount = React.useMemo(
            () => calculateTrueCount(runningCount, decksRemaining),
            [runningCount, decksRemaining]
        )

        // Screen reader announcement text
        const srAnnouncement = React.useMemo(() => {
            const countStatus =
                runningCount > 0
                    ? 'positive'
                    : runningCount < 0
                      ? 'negative'
                      : 'neutral'
            return `Count updated. Running count: ${runningCount > 0 ? '+' : ''}${runningCount} (${countStatus}). True count: ${trueCount > 0 ? '+' : ''}${trueCount.toFixed(1)}. Decks remaining: ${decksRemaining.toFixed(1)}.`
        }, [runningCount, trueCount, decksRemaining])

        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                {/* ARIA live region for screen reader announcements */}
                <div
                    className="sr-only"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {srAnnouncement}
                </div>

                <RunningCountCard runningCount={runningCount} />
                <TrueCountCard
                    runningCount={runningCount}
                    decksRemaining={decksRemaining}
                />
                <DecksRemainingCard
                    deckCount={deckCount}
                    selectedCardsCount={selectedCardsCount}
                />
            </div>
        )
    }
)

CountDisplay.displayName = 'CountDisplay'
