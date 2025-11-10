/**
 * ControlPanel Component
 *
 * Contains the reset button and other control actions for the card counter.
 * Provides confirmation dialog before reset and keyboard shortcut support.
 *
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5
 */

import React, { useState, useEffect } from 'react'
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
import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ControlPanelProps {
    /**
     * Callback when reset is confirmed
     */
    onReset: () => void

    /**
     * Current deck count (for display in confirmation)
     */
    deckCount?: number
}

/**
 * ControlPanel component with reset functionality
 */
export const ControlPanel = React.memo<ControlPanelProps>(
    ({ onReset, deckCount }) => {
        const [showConfirmation, setShowConfirmation] = useState(false)

        /**
         * Handle reset button click
         * Shows confirmation dialog
         */
        const handleResetClick = React.useCallback(() => {
            setShowConfirmation(true)
        }, [])

        /**
         * Handle confirmation of reset
         */
        const handleConfirm = React.useCallback(() => {
            onReset()
            setShowConfirmation(false)
        }, [onReset])

        /**
         * Handle cancellation of reset
         */
        const handleCancel = React.useCallback(() => {
            setShowConfirmation(false)
        }, [])

        /**
         * Keyboard shortcut handler for Ctrl/Cmd + R
         */
        useEffect(() => {
            const handleKeyDown = (event: KeyboardEvent) => {
                // Check for Ctrl+R (Windows/Linux) or Cmd+R (Mac)
                if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
                    event.preventDefault() // Prevent browser reload
                    setShowConfirmation(true)
                }
            }

            window.addEventListener('keydown', handleKeyDown)

            return () => {
                window.removeEventListener('keydown', handleKeyDown)
            }
        }, [])

        return (
            <div
                className="flex flex-col gap-4"
                role="region"
                aria-labelledby="controls-heading"
            >
                {/* Section Label */}
                <h3
                    className="text-base md:text-lg font-semibold text-slate-200"
                    id="controls-heading"
                >
                    Controls
                </h3>

                {/* Reset Button */}
                <button
                    type="button"
                    onClick={handleResetClick}
                    aria-label="Reset shoe and clear all counts. Keyboard shortcut: Control plus R"
                    aria-describedby="reset-description"
                    className={cn(
                        'flex items-center justify-center gap-2 px-4 py-3 rounded-lg',
                        'text-sm font-semibold transition-all duration-200 ease-out',
                        'bg-orange-600 text-white hover:bg-orange-700',
                        'focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-slate-900',
                        'hover:scale-105 hover:shadow-xl active:scale-95',
                        'shadow-lg shadow-orange-600/30'
                    )}
                >
                    <RotateCcw
                        className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                        aria-hidden="true"
                    />
                    <span>Reset Shoe</span>
                </button>

                {/* Keyboard shortcut hint */}
                <div
                    className="text-xs text-slate-400 text-center"
                    id="reset-description"
                >
                    Keyboard:{' '}
                    <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-300 font-mono shadow-sm">
                        Ctrl+R
                    </kbd>
                </div>

                {/* Confirmation Dialog */}
                <AlertDialog
                    open={showConfirmation}
                    onOpenChange={setShowConfirmation}
                >
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Reset Shoe?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will reset the running count to zero, clear
                                all card selections, and erase the card history.
                                {deckCount !== undefined && (
                                    <span className="mt-2 block text-slate-200">
                                        Your deck configuration ({deckCount}{' '}
                                        deck{deckCount > 1 ? 's' : ''}) will be
                                        preserved.
                                    </span>
                                )}
                                <span className="mt-2 block font-semibold text-orange-400">
                                    This action cannot be undone.
                                </span>
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                                Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleConfirm}
                                className="bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
                            >
                                Reset Shoe
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        )
    }
)

ControlPanel.displayName = 'ControlPanel'
