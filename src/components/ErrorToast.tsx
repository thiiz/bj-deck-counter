import React, { useEffect } from 'react'
import { X, AlertCircle, AlertTriangle, XCircle } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import type { ErrorState } from '@/types'

interface ErrorToastProps {
    error: ErrorState | null
    onDismiss: () => void
}

/**
 * ErrorToast component displays error notifications with auto-dismiss functionality
 *
 * Features:
 * - Auto-dismisses after 2 seconds
 * - Manual dismiss with X button
 * - Slide-in animation from top
 * - Styled based on error type
 *
 * Requirements: 10.1, 10.3
 */
export const ErrorToast = React.memo<ErrorToastProps>(
    ({ error, onDismiss }) => {
        // Auto-dismiss after 2 seconds
        useEffect(() => {
            if (error) {
                const timer = setTimeout(() => {
                    onDismiss()
                }, 2000)

                return () => clearTimeout(timer)
            }
        }, [error, onDismiss])

        // Don't render if no error
        if (!error) {
            return null
        }

        // Get styling based on error type
        const getErrorStyles = (type: ErrorState['type']) => {
            switch (type) {
                case 'card_depleted':
                    return {
                        container: 'bg-orange-500/90 border-orange-600',
                        icon: <AlertTriangle className="h-5 w-5 text-white" />,
                        iconBg: 'bg-orange-600'
                    }
                case 'calculation_error':
                    return {
                        container: 'bg-red-500/90 border-red-600',
                        icon: <XCircle className="h-5 w-5 text-white" />,
                        iconBg: 'bg-red-600'
                    }
                case 'validation_error':
                    return {
                        container: 'bg-yellow-500/90 border-yellow-600',
                        icon: <AlertCircle className="h-5 w-5 text-white" />,
                        iconBg: 'bg-yellow-600'
                    }
                default:
                    return {
                        container: 'bg-red-500/90 border-red-600',
                        icon: <AlertCircle className="h-5 w-5 text-white" />,
                        iconBg: 'bg-red-600'
                    }
            }
        }

        const styles = getErrorStyles(error.type)

        // Get error type description for screen readers
        const getErrorTypeDescription = (type: ErrorState['type']): string => {
            switch (type) {
                case 'card_depleted':
                    return 'Warning: Card depleted.'
                case 'calculation_error':
                    return 'Error: Calculation error.'
                case 'validation_error':
                    return 'Warning: Validation error.'
                default:
                    return 'Error:'
            }
        }

        const errorTypeDescription = getErrorTypeDescription(error.type)

        return (
            <div
                className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 animate-in slide-in-from-top-5 duration-300"
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
            >
                <div
                    className={cn(
                        'flex items-start gap-3 p-4 rounded-lg border-2 shadow-xl backdrop-blur-sm',
                        'transition-all duration-200 ease-out',
                        styles.container
                    )}
                >
                    {/* Icon */}
                    <div
                        className={cn(
                            'shrink-0 rounded-full p-1 transition-transform duration-200 hover:scale-110',
                            styles.iconBg
                        )}
                        aria-hidden="true"
                    >
                        {styles.icon}
                    </div>

                    {/* Message */}
                    <div className="flex-1 pt-0.5">
                        <p className="text-sm font-medium text-white leading-relaxed">
                            <span className="sr-only">
                                {errorTypeDescription}{' '}
                            </span>
                            {error.message}
                        </p>
                    </div>

                    {/* Dismiss Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 h-6 w-6 rounded-full hover:bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 hover:scale-110 active:scale-95"
                        onClick={onDismiss}
                        aria-label="Dismiss error notification"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </Button>
                </div>
            </div>
        )
    }
)

ErrorToast.displayName = 'ErrorToast'
