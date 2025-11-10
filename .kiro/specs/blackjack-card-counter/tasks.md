# Implementation Plan

- [x]   1. Set up core data models and types
    - Create TypeScript interfaces for Card, AppState, CardHistoryEntry, and ErrorState
    - Implement Zod validation schemas for runtime type checking
    - Create utility functions for card counting logic (getCountValue, calculateTrueCount, calculateDecksRemaining)
    - Define action types and reducer interface for state management
    - _Requirements: 1.1, 2.1, 2.2, 4.1, 10.4_

-

- [x]   2. Implement state management with reducer
    - Create the main app reducer function handling all action types (SELECT_CARD, CHANGE_DECK_COUNT, RESET_SHOE, SET_ERROR, TOGGLE_INSTRUCTIONS)
    - Implement card selection logic with depletion validation
    - Implement deck count change logic with state reset
    - Implement reset functionality preserving deck configuration
    - Add error state management
    - _Requirements: 1.2, 3.2, 3.3, 6.2, 6.3, 6.4, 6.5, 10.1, 10.4_

- [x]   3. Create CountDisplay component
    - Build RunningCountCard sub-component with color-coded display
    - Build TrueCountCard sub-component with calculation and formatting
    - Build DecksRemainingCard sub-component with precision formatting
    - Implement color coding logic (red for negative, gray for neutral, green for positive)
    - Add tooltip integration for each count display
    - Implement memoization for performance optimization
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 4.2, 4.3, 4.4, 9.2, 9.3_

- [x]   4. Create CardButton component
    - Implement card button with image display from /decks/ directory
    - Add click handler for card selection
    - Implement visual states (available, partially selected, depleted)
    - Add hover and focus effects with scale animations
    - Implement depletion indicator badge showing remaining count
    - Add keyboard navigation support (Tab, Enter, Space)
    - Implement accessibility attributes (aria-label, aria-pressed, aria-disabled)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 12.1, 12.2, 12.5_

- [x]   5. Create CardSelectionGrid component
    - Build 13×4 grid layout (ranks × suits) using Tailwind grid
    - Implement card ordering (A, 2-10, J, Q, K by Spades, Hearts, Diamonds, Clubs)
    - Integrate CardButton components for all 52 card types
    - Pass selectedCards map and onCardSelect handler to buttons
    - Implement responsive grid layout for different screen sizes
    - Add memoization to prevent unnecessary re-renders
    - _Requirements: 1.1, 1.2, 8.3_

- [x]   6. Create BettingStrategy component
    - Implement betting recommendation calculation logic based on true count thresholds
    - Create visual card container with gradient backgrounds
    - Display multiplier and label with appropriate styling
    - Implement color transitions based on recommendation (red, yellow, green, emerald)
    - Add tooltip explaining betting recommendation logic
    - Implement smooth color transition animations
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 9.4_

- [x]   7. Create CardHistory component
    - Build scrollable container with custom scrollbar styling
    - Create HistoryEntry sub-component displaying card info, count value, and timestamp
    - Implement reverse chronological ordering (newest first)
    - Add auto-scroll to top on new entry
    - Implement color coding for count values (+1 green, 0 gray, -1 red)
    - Format relative timestamps (e.g., "2s ago")
    - Limit visible entries with scrolling for performance
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x]   8. Create DeckSelector component
    - Build dropdown or button group for selecting 1-8 decks
    - Implement current selection highlighting
    - Add confirmation dialog when changing deck count (warns about reset)
    - Integrate with state management to dispatch CHANGE_DECK_COUNT action
    - Display current deck count prominently
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x]   9. Create ControlPanel with ResetButton
    - Build reset button with warning color styling (orange)
    - Implement confirmation dialog before reset
    - Add keyboard shortcut support (Ctrl/Cmd + R)
    - Integrate with state management to dispatch RESET_SHOE action

    - Ensure button is accessible within 2 clicks

    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ]   10. Create InstructionsModal component
    - Build modal dialog with sections for Hi-Lo system, usage instructions, and keyboard shortcuts
    - Implement auto-show on first launch using localStorage flag

    - Add help button trigger in header

    - Implement keyboard shortcut (F1 or ?) to open modal
    - Add close functionality with Escape key

    - Implement focus trapping within modal
    - Style with clear typography and visual hierarchy
    - _Requirements: 9.1, 9.5, 12.3_

- [x]   11. Create ErrorToast component
    - Build toast notification component for error display
    - Implement auto-dismiss after 2 seconds
    - Add manual dismiss button
    - Implement slide-in animation from top

    - Style based on error type (card_depleted, calculation_error, validation_error)
    - Integrate with error state from reducer

    - _Requirements: 10.1, 10.3_

- [x]   12. Create AppLayout component
    - Build responsive layout container with 3-column grid for desktop
    - Implement responsive breakpoints (mobile, tablet, desktop)
    - Add Header section with logo, DeckSelector, and HelpButton
    - Add MainContent section with CountDisplay, BettingStrategy, and CardSelectionGrid

    - Add Sidebar section with ControlPanel and CardHistory
    - Apply dark theme styling with gradient background

    - Ensure proper spacing and padding
    - _Requirements: 8.1, 8.3, 8.4, 8.5_

- [x]   13. Implement main App component with state integration
    - Initialize app state using useReducer with initial values

    - Implement state persistence to localStorage (save on update, restore on launch)
    - Create derived values using useMemo (trueCount, decksRemaining, bettingRecommendation)
    - Implement event handlers using useCallback (handleCardSelect, handleDeckChange, handleReset)
    - Wire up all child components with props and handlers
    - Implement first-launch detection for instructions modal
    - Add global keyboard event listener for shortcuts
    - _Requirements: 1.2, 2.3, 2.4, 3.2, 4.3, 5.5, 6.2, 6.3, 9.1, 11.2, 11.4, 12.1_

- [x]   14. Implement error handling and validation
    - Add card depletion validation in reducer
    - Implement error state management and display
    - Add try-catch blocks for calculation functions
    - Implement state validation using Zod schemas
    - Add rapid click prevention logic
    - Ensure state preservation on errors
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [x]   15. Add accessibility features
    - Implement ARIA labels for all interactive elements
    - Add visible focus indicators (2px border) for keyboard navigation
    - Implement ARIA live regions for count updates
    - Add screen reader announcements for betting recommendations and errors
    - Ensure all tooltips are keyboard accessible
    - Verify tab order is logical and complete

    - Test with screen reader (NVDA or JAWS)
    - _Requirements: 8.2, 9.2, 9.3, 9.4, 12.1, 12.2, 12.3, 12.4, 12.5_

- [x]   16. Optimize performance
    - Add React.memo to pure components (CardButton, HistoryEntry, CountDisplay cards)
    - Implement useMemo for expensive calculations (trueCount, decksRemaining, bettingRecommendation)
    - Implement useCallback for event handlers to prevent re-renders
    - Add debounced localStorage save (500ms)
    - Optimize card grid rendering with proper key props
    - Verify performance metrics (TTI < 2s, selection latency < 100ms, memory < 150MB)
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [x]   17. Style and polish UI
    - Apply Tailwind CSS utilities for all components
    - Implement responsive design with mobile-first approach
    - Add smooth transitions and animations (scale, color, opacity)
    - Ensure high contrast ratios (4.5:1 minimum) for text
    - Implement custom scrollbar styling for history
    - Add visual feedback for all interactions (hover, focus, active states)
    - Verify dark theme consistency across all components
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ]\* 18. Write unit tests for core logic
    - Write tests for getCountValue function (all ranks)
    - Write tests for calculateTrueCount function (various scenarios, edge cases)
    - Write tests for calculateDecksRemaining function
    - Write tests for getBettingRecommendation function (all thresholds)
    - Write tests for app reducer (all action types, edge cases)
    - Write tests for card depletion validation
    - Write tests for state validation with Zod schemas
    - _Requirements: All requirements (validation)_

- [ ]\* 19. Write component tests
    - Write tests for CountDisplay component (rendering, color coding)
    - Write tests for CardButton component (click handling, states, accessibility)
    - Write tests for BettingStrategy component (recommendation display)
    - Write tests for CardHistory component (entry rendering, scrolling)
    - Write tests for DeckSelector component (selection, confirmation)
    - Write tests for ResetButton component (confirmation, reset action)
    - Write tests for InstructionsModal component (display, keyboard shortcuts)
    - _Requirements: All requirements (validation)_

- [ ]\* 20. Perform integration and accessibility testing
    - Test complete shoe workflow (select cards, verify counts, reset)
    - Test deck count change workflow with confirmation
    - Test error handling flow (depleted card, error display, recovery)
    - Test keyboard navigation through all interactive elements
    - Run axe-core accessibility audit
    - Test with screen reader (NVDA or JAWS)
    - Verify WCAG AA compliance (contrast, focus indicators, labels)
    - Test responsive layout on various screen sizes
    - _Requirements: All requirements (validation)_
