/**
 * CardHistory Component
 *
 * Displays a scrollable log of selected cards in reverse chronological order.
 * Each entry shows card info, count value, and relative timestamp.
 *
 * Requirements: 7.1, 7.2, 7.3, 7.4, 7.5
 */

import React, { useEffect, useRef } from 'react'
import type { CardHistoryEntry } from '@/types'

interface CardHistoryProps {
    history: CardHistoryEntry[]
}

/**
 * Format timestamp as relative time (e.g., "2s ago", "5m ago")
 */
function formatRelativeTime(timestamp: number): string {
    const now = Date.now()
    const diffMs = now - timestamp
    const diffSeconds = Math.floor(diffMs / 1000)

    if (diffSeconds < 60) {
        return `${diffSeconds}s ago`
    }

    const diffMinutes = Math.floor(diffSeconds / 60)
    if (diffMinutes < 60) {
        return `${diffMinutes}m ago`
    }

    const diffHours = Math.floor(diffMinutes / 60)
    return `${diffHours}h ago`
}

/**
 * Get color class based on count value
 * +1: green, 0: gray, -1: red
 */
function getCountValueColor(countValue: -1 | 0 | 1): string {
    if (countValue === 1) return 'text-green-500'
    if (countValue === 0) return 'text-slate-400'
    return 'text-red-500'
}

/**
 * Get suit symbol
 */
function getSuitSymbol(suit: string): string {
    const suitSymbols: Record<string, string> = {
        spades: '♠',
        hearts: '♥',
        diamonds: '♦',
        clubs: '♣'
    }
    return suitSymbols[suit] || suit
}

/**
 * Get suit color class
 */
function getSuitColor(suit: string): string {
    if (suit === 'hearts' || suit === 'diamonds') {
        return 'text-red-400'
    }
    return 'text-slate-300'
}

/**
 * HistoryEntry Sub-component
 * Displays a single card history entry
 */
const HistoryEntry = React.memo<{ entry: CardHistoryEntry }>(({ entry }) => {
    const suitSymbol = getSuitSymbol(entry.suit)
    const suitColor = getSuitColor(entry.suit)
    const countColor = getCountValueColor(entry.countValue)
    const relativeTime = formatRelativeTime(entry.timestamp)

    // Screen reader friendly description
    const srDescription = `${entry.rank} of ${entry.suit}, count value ${entry.countValue > 0 ? 'plus' : entry.countValue < 0 ? 'minus' : ''} ${Math.abs(entry.countValue)}, selected ${relativeTime}`

    return (
        <div
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-800/80 hover:border-slate-600/70 hover:shadow-lg transition-all duration-200 ease-out"
            role="listitem"
            aria-label={srDescription}
        >
            {/* Card Info */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="text-lg md:text-xl font-bold text-slate-200">
                        {entry.rank}
                    </span>
                    <span className={`text-xl md:text-2xl ${suitColor}`}>
                        {suitSymbol}
                    </span>
                </div>
            </div>

            {/* Count Value and Timestamp */}
            <div
                className="flex items-center gap-3 md:gap-4"
                aria-hidden="true"
            >
                <span className={`text-base font-bold ${countColor}`}>
                    {entry.countValue > 0 ? '+' : ''}
                    {entry.countValue}
                </span>
                <span className="text-sm text-slate-400">{relativeTime}</span>
            </div>
        </div>
    )
})

HistoryEntry.displayName = 'HistoryEntry'

/**
 * CardHistory Component
 * Main component with scrollable container
 */
export const CardHistory = React.memo<CardHistoryProps>(({ history }) => {
    const containerRef = useRef<HTMLDivElement>(null)

    // Auto-scroll to top on new entry
    useEffect(() => {
        if (containerRef.current && history.length > 0) {
            containerRef.current.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
        }
    }, [history.length])

    return (
        <div className="flex flex-col h-full bg-slate-900/60 backdrop-blur-md rounded-xl p-5 border border-slate-700/50 shadow-xl">
            <h3
                className="text-lg md:text-xl font-bold text-slate-200 mb-4"
                id="card-history-heading"
            >
                Card History
            </h3>

            {/* Scrollable Container */}
            <div
                ref={containerRef}
                className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar"
                style={{ maxHeight: '400px' }}
                role="log"
                aria-labelledby="card-history-heading"
                aria-live="polite"
                aria-atomic="false"
                aria-relevant="additions"
            >
                {history.length === 0 ? (
                    <div
                        className="flex items-center justify-center h-32 text-slate-400 text-base"
                        role="status"
                    >
                        No cards selected yet
                    </div>
                ) : (
                    history.map((entry) => (
                        <HistoryEntry key={entry.id} entry={entry} />
                    ))
                )}
            </div>
        </div>
    )
})

CardHistory.displayName = 'CardHistory'
