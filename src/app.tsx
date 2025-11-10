import {
    useReducer,
    useCallback,
    useMemo,
    useEffect,
    useState,
    useRef
} from 'react'
import { AppLayout } from './components/AppLayout'
import { BettingStrategy } from './components/BettingStrategy'
import { CountDisplay } from './components/CountDisplay'
import { CardSelectionGrid } from './components/CardSelectionGrid'
import { CardHistory } from './components/CardHistory'
import { ControlPanel } from './components/ControlPanel'
import { DeckSelector } from './components/DeckSelector'
import { ErrorToast } from './components/ErrorToast'
import { HelpButton } from './components/HelpButton'
import {
    InstructionsModal,
    useInstructionsModal
} from './components/InstructionsModal'
import { appReducer, createInitialState } from './reducers/appReducer'
import {
    calculateTrueCount,
    calculateDecksRemaining,
    getTotalSelectedCards
} from './utils'
import { AppStateSchema } from './schemas'
import type { Rank, Suit, AppState } from './types'

// LocalStorage key for state persistence
const STORAGE_KEY = 'blackjack-counter-state'
const FIRST_LAUNCH_KEY = 'blackjack-counter-first-launch'

/**
 * Load state from localStorage with validation
 */
function loadState(): AppState | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (!saved) return null

        const parsed = JSON.parse(saved)

        // Convert selectedCards from array to Map
        if (parsed.selectedCards && Array.isArray(parsed.selectedCards)) {
            parsed.selectedCards = new Map(parsed.selectedCards)
        }

        // Validate the loaded state using Zod schema
        const validation = AppStateSchema.safeParse(parsed)
        if (!validation.success) {
            console.error('Loaded state failed validation:', validation.error)
            console.log('Clearing invalid state from localStorage')
            localStorage.removeItem(STORAGE_KEY)
            return null
        }

        return parsed
    } catch (error) {
        console.error('Failed to load state:', error)
        // Clear corrupted state
        try {
            localStorage.removeItem(STORAGE_KEY)
        } catch (e) {
            console.error('Failed to clear corrupted state:', e)
        }
        return null
    }
}

/**
 * Save state to localStorage (debounced) with validation
 */
let saveTimeout: NodeJS.Timeout | null = null
function saveState(state: AppState): void {
    if (saveTimeout) {
        clearTimeout(saveTimeout)
    }

    saveTimeout = setTimeout(() => {
        try {
            // Validate state before saving
            const validation = AppStateSchema.safeParse(state)
            if (!validation.success) {
                console.error(
                    'State validation failed before save:',
                    validation.error
                )
                return
            }

            const toSave = {
                ...state,
                // Convert Map to array for JSON serialization
                selectedCards: Array.from(state.selectedCards.entries())
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
        } catch (error) {
            console.error('Failed to save state:', error)
        }
    }, 500)
}

/**
 * Check if this is the first launch
 */
function isFirstLaunch(): boolean {
    const hasLaunched = localStorage.getItem(FIRST_LAUNCH_KEY)
    if (!hasLaunched) {
        localStorage.setItem(FIRST_LAUNCH_KEY, 'true')
        return true
    }
    return false
}

function App() {
    // Initialize state with useReducer
    const [state, dispatch] = useReducer(appReducer, null, () => {
        // Try to restore from localStorage, otherwise use default
        const savedState = loadState()
        return savedState || createInitialState(6)
    })

    // Rapid click prevention state
    const [isProcessing, setIsProcessing] = useState(false)
    const processingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    // Save state to localStorage whenever it changes
    useEffect(() => {
        saveState(state)
    }, [state])

    // Calculate derived values using useMemo with error handling
    const selectedCardsCount = useMemo(() => {
        try {
            return getTotalSelectedCards(state.selectedCards)
        } catch (error) {
            console.error('Error calculating selected cards count:', error)
            return 0
        }
    }, [state.selectedCards])

    const decksRemaining = useMemo(() => {
        try {
            return calculateDecksRemaining(selectedCardsCount, state.deckCount)
        } catch (error) {
            console.error('Error calculating decks remaining:', error)
            return state.deckCount
        }
    }, [selectedCardsCount, state.deckCount])

    const trueCount = useMemo(() => {
        try {
            return calculateTrueCount(state.runningCount, decksRemaining)
        } catch (error) {
            console.error('Error calculating true count:', error)
            return 0
        }
    }, [state.runningCount, decksRemaining])

    // Event handlers using useCallback with rapid click prevention
    const handleCardSelect = useCallback(
        (cardId: string, rank: Rank, suit: Suit) => {
            // Prevent rapid clicks
            if (isProcessing) {
                console.log('Card selection in progress, ignoring click')
                return
            }

            setIsProcessing(true)

            // Dispatch the action
            dispatch({
                type: 'SELECT_CARD',
                payload: { cardId, rank, suit }
            })

            // Clear processing flag after minimum delay (50ms)
            if (processingTimeoutRef.current) {
                clearTimeout(processingTimeoutRef.current)
            }

            processingTimeoutRef.current = setTimeout(() => {
                setIsProcessing(false)
            }, 50)
        },
        [isProcessing]
    )

    const handleDeckChange = useCallback((newDeckCount: number) => {
        dispatch({
            type: 'CHANGE_DECK_COUNT',
            payload: newDeckCount
        })
    }, [])

    const handleReset = useCallback(() => {
        dispatch({ type: 'RESET_SHOE' })
    }, [])

    const handleDismissError = useCallback(() => {
        dispatch({ type: 'SET_ERROR', payload: null })
    }, [])

    // Instructions modal state with first-launch detection
    const { open: instructionsOpen, setOpen: setInstructionsOpen } =
        useInstructionsModal()

    // Show instructions on first launch
    useEffect(() => {
        if (isFirstLaunch()) {
            setInstructionsOpen(true)
        }
    }, [setInstructionsOpen])

    // Global keyboard event listener for shortcuts
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Ctrl/Cmd + R: Reset
            if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
                event.preventDefault()
                handleReset()
            }

            // F1 or ?: Open instructions
            if (event.key === 'F1' || event.key === '?') {
                event.preventDefault()
                setInstructionsOpen(true)
            }

            // Escape: Close instructions modal
            if (event.key === 'Escape' && instructionsOpen) {
                setInstructionsOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [handleReset, instructionsOpen, setInstructionsOpen])

    // Cleanup processing timeout on unmount
    useEffect(() => {
        return () => {
            if (processingTimeoutRef.current) {
                clearTimeout(processingTimeoutRef.current)
            }
        }
    }, [])

    return (
        <>
            {/* Skip to main content link for keyboard navigation */}
            <a href="#main-content" className="skip-to-main">
                Skip to main content
            </a>

            <AppLayout>
                {/* Error Toast */}
                <ErrorToast
                    error={state.error}
                    onDismiss={handleDismissError}
                />

                {/* Instructions Modal */}
                <InstructionsModal
                    open={instructionsOpen}
                    onOpenChange={setInstructionsOpen}
                />

                {/* Header Section */}
                <AppLayout.Header>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-linear-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-600/30 transition-transform duration-200 hover:scale-110">
                            <span className="text-white font-bold text-xl md:text-2xl">
                                ♠
                            </span>
                        </div>
                        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                            Blackjack Card Counter
                        </h1>
                    </div>
                    <div className="flex items-center gap-3 md:gap-4">
                        <DeckSelector
                            value={state.deckCount}
                            onChange={handleDeckChange}
                        />
                        <HelpButton onClick={() => setInstructionsOpen(true)} />
                    </div>
                </AppLayout.Header>

                {/* Main Content Section */}
                <AppLayout.MainContent>
                    {/* Main content anchor for skip link */}
                    <div
                        id="main-content"
                        tabIndex={-1}
                        className="focus:outline-none"
                    >
                        {/* Count Display */}
                        <CountDisplay
                            runningCount={state.runningCount}
                            deckCount={state.deckCount}
                            selectedCardsCount={selectedCardsCount}
                        />

                        {/* Betting Strategy */}
                        <BettingStrategy trueCount={trueCount} />

                        {/* Card Selection Grid */}
                        <CardSelectionGrid
                            deckCount={state.deckCount}
                            selectedCards={state.selectedCards}
                            onCardSelect={handleCardSelect}
                        />
                    </div>
                </AppLayout.MainContent>

                {/* Sidebar Section */}
                <AppLayout.Sidebar>
                    {/* Control Panel */}
                    <ControlPanel
                        onReset={handleReset}
                        deckCount={state.deckCount}
                    />

                    {/* Card History */}
                    <CardHistory history={state.cardHistory} />
                </AppLayout.Sidebar>
            </AppLayout>
        </>
    )
}

export default App
