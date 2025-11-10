/**
 * BettingStrategy Component
 *
 * Displays betting recommendations based on the true count.
 * Uses color-coded visual feedback and smooth transitions.
 *
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 9.4
 */

import React from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from '@/components/ui/tooltip'

interface BettingStrategyProps {
    trueCount: number
}

interface BettingRecommendation {
    multiplier: string
    label: string
    color: 'red' | 'yellow' | 'green' | 'emerald'
    bgGradient: string
    textColor: string
    borderColor: string
}

/**
 * Calculate betting recommendation based on true count thresholds
 *
 * Requirements:
 * - 5.1: True count < 1 → Minimum Bet
 * - 5.2: True count 1-2 → 2x Minimum
 * - 5.3: True count 2-3 → 4x Minimum
 * - 5.4: True count > 3 → 5x Minimum or More
 */
function getBettingRecommendation(trueCount: number): BettingRecommendation {
    // Requirement 5.1: True count < 1
    if (trueCount < 1) {
        return {
            multiplier: '1x',
            label: 'Minimum Bet',
            color: 'red',
            bgGradient: 'from-red-900/40 to-red-800/40',
            textColor: 'text-red-400',
            borderColor: 'border-red-700'
        }
    }

    // Requirement 5.2: True count between 1 and 2 (inclusive)
    if (trueCount < 2) {
        return {
            multiplier: '2x',
            label: '2x Minimum',
            color: 'yellow',
            bgGradient: 'from-yellow-900/40 to-yellow-800/40',
            textColor: 'text-yellow-400',
            borderColor: 'border-yellow-700'
        }
    }

    // Requirement 5.3: True count between 2 and 3 (inclusive)
    if (trueCount < 3) {
        return {
            multiplier: '4x',
            label: '4x Minimum',
            color: 'green',
            bgGradient: 'from-green-900/40 to-green-800/40',
            textColor: 'text-green-400',
            borderColor: 'border-green-700'
        }
    }

    // Requirement 5.4: True count > 3
    return {
        multiplier: '5x+',
        label: '5x Minimum or More',
        color: 'emerald',
        bgGradient: 'from-emerald-900/40 to-emerald-800/40',
        textColor: 'text-emerald-400',
        borderColor: 'border-emerald-700'
    }
}

/**
 * BettingStrategy Component
 *
 * Displays betting recommendation with:
 * - Visual card container with gradient backgrounds
 * - Multiplier and label with appropriate styling
 * - Color transitions based on recommendation
 * - Tooltip explaining betting recommendation logic
 * - Smooth color transition animations
 */
export const BettingStrategy = React.memo<BettingStrategyProps>(
    ({ trueCount }) => {
        // Calculate recommendation based on true count
        const recommendation = React.useMemo(
            () => getBettingRecommendation(trueCount),
            [trueCount]
        )

        // Screen reader announcement for betting recommendation
        const srAnnouncement = React.useMemo(() => {
            return `Betting recommendation: ${recommendation.label}. Bet ${recommendation.multiplier} of your minimum bet.`
        }, [recommendation])

        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div
                            className={`
              flex flex-col items-center justify-center 
              rounded-xl p-7 md:p-9 shadow-xl 
              bg-linear-to-br ${recommendation.bgGradient}
              border ${recommendation.borderColor}
              hover:border-opacity-80 hover:shadow-2xl hover:scale-[1.03]
              transition-all duration-300 ease-out backdrop-blur-md
            `}
                            role="region"
                            aria-label="Betting strategy recommendation"
                            tabIndex={0}
                        >
                            {/* ARIA live region for screen reader announcements */}
                            <div
                                className="sr-only"
                                role="status"
                                aria-live="polite"
                                aria-atomic="true"
                            >
                                {srAnnouncement}
                            </div>

                            <span
                                className="text-sm md:text-base text-slate-300 mb-4 font-semibold tracking-wide"
                                id="betting-strategy-label"
                            >
                                Betting Strategy
                            </span>

                            {/* Multiplier display */}
                            <span
                                className={`
                text-5xl md:text-6xl font-bold mb-2
                ${recommendation.textColor}
                transition-colors duration-300
              `}
                                aria-labelledby="betting-strategy-label"
                                aria-describedby="betting-multiplier"
                            >
                                <span
                                    id="betting-multiplier"
                                    className="sr-only"
                                >
                                    {recommendation.multiplier} multiplier
                                </span>
                                <span aria-hidden="true">
                                    {recommendation.multiplier}
                                </span>
                            </span>

                            {/* Label display */}
                            <span
                                className={`
                text-lg md:text-xl font-semibold
                ${recommendation.textColor}
                transition-colors duration-300
              `}
                                aria-describedby="betting-label"
                            >
                                <span id="betting-label" className="sr-only">
                                    {recommendation.label}
                                </span>
                                <span aria-hidden="true">
                                    {recommendation.label}
                                </span>
                            </span>
                        </div>
                    </TooltipTrigger>

                    {/* Requirement 9.4: Tooltip explaining betting recommendation logic */}
                    <TooltipContent>
                        <div className="max-w-xs space-y-2">
                            <p className="font-semibold">
                                Betting Recommendation Logic:
                            </p>
                            <ul className="text-sm space-y-1">
                                <li>
                                    • True Count &lt; 1: Bet minimum (house
                                    advantage)
                                </li>
                                <li>
                                    • True Count 1-2: Bet 2x minimum (slight
                                    advantage)
                                </li>
                                <li>
                                    • True Count 2-3: Bet 4x minimum (good
                                    advantage)
                                </li>
                                <li>
                                    • True Count &gt; 3: Bet 5x+ minimum (strong
                                    advantage)
                                </li>
                            </ul>
                            <p className="text-xs text-slate-400 mt-2">
                                Higher true counts indicate more high cards
                                remaining, which favors the player.
                            </p>
                        </div>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        )
    }
)

BettingStrategy.displayName = 'BettingStrategy'
