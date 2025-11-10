# Requirements Document

## Introduction

This document specifies the requirements for a comprehensive blackjack card counting application built with Tauri v2, React, and Tailwind CSS v4. The application enables users to manually track cards dealt during blackjack gameplay, calculate running and true counts, receive betting strategy recommendations, and maintain a history of card selections. The system prioritizes an intuitive, accessible, and performant user experience optimized for quick interaction during live gameplay.

## Glossary

- **Card Counter Application**: The desktop application system that tracks blackjack cards and provides counting analytics
- **User**: The person operating the Card Counter Application
- **Running Count**: The cumulative count value based on cards selected using the Hi-Lo counting system
- **True Count**: The running count divided by the number of decks remaining
- **Deck Configuration**: The total number of decks in the shoe (1-8 decks)
- **Card Selection Interface**: The visual deck representation where users select dealt cards
- **Betting Strategy Display**: The component that shows recommended betting actions based on count values
- **Card History Log**: The chronological record of all cards selected during the current shoe
- **Shoe**: The complete set of cards being tracked (one or more decks)
- **Hi-Lo Counting System**: A card counting method where cards 2-6 = +1, 7-9 = 0, 10-A = -1
- **Reset Action**: The operation that clears all counts and history to start tracking a new shoe

## Requirements

### Requirement 1

**User Story:** As a blackjack player, I want to manually select each dealt card from a visual representation, so that I can accurately track the cards during gameplay.

#### Acceptance Criteria

1. THE Card Counter Application SHALL display a visual representation of all 52 card types organized by suit and rank
2. WHEN the User clicks on a card in the Card Selection Interface, THE Card Counter Application SHALL register that card as dealt and update the Running Count within 100 milliseconds
3. THE Card Counter Application SHALL provide visual feedback within 50 milliseconds when a card is selected
4. THE Card Counter Application SHALL support keyboard navigation for card selection using arrow keys and Enter key
5. WHEN a card type has been selected a number of times equal to the Deck Configuration multiplied by the card frequency, THE Card Counter Application SHALL visually indicate that card type is depleted

### Requirement 2

**User Story:** As a card counter, I want to see the running count and true count displayed prominently, so that I can make informed betting decisions quickly.

#### Acceptance Criteria

1. THE Card Counter Application SHALL display the Running Count with a font size at least 24 pixels
2. THE Card Counter Application SHALL calculate and display the True Count by dividing the Running Count by the number of decks remaining, rounded to one decimal place
3. WHEN the Running Count changes, THE Card Counter Application SHALL update the displayed Running Count within 100 milliseconds
4. WHEN the Running Count changes, THE Card Counter Application SHALL update the displayed True Count within 100 milliseconds
5. THE Card Counter Application SHALL use color coding to indicate count favorability (negative counts in red, neutral in gray, positive counts in green)

### Requirement 3

**User Story:** As a user, I want to configure the number of decks in the shoe, so that I can accurately calculate the true count for different game variations.

#### Acceptance Criteria

1. THE Card Counter Application SHALL provide a deck configuration selector with options from 1 to 8 decks
2. WHEN the User changes the Deck Configuration, THE Card Counter Application SHALL recalculate the True Count within 100 milliseconds
3. WHEN the User changes the Deck Configuration, THE Card Counter Application SHALL reset the Running Count to zero
4. WHEN the User changes the Deck Configuration, THE Card Counter Application SHALL clear the Card History Log
5. THE Card Counter Application SHALL display the current Deck Configuration value prominently near the count displays

### Requirement 4

**User Story:** As a card counter, I want to see how many decks remain in the shoe, so that I can calculate the true count mentally and verify the application's calculations.

#### Acceptance Criteria

1. THE Card Counter Application SHALL calculate decks remaining by dividing the number of unselected cards by 52, rounded to one decimal place
2. THE Card Counter Application SHALL display the decks remaining value with a font size at least 18 pixels
3. WHEN a card is selected, THE Card Counter Application SHALL update the decks remaining display within 100 milliseconds
4. THE Card Counter Application SHALL display decks remaining with one decimal place precision

### Requirement 5

**User Story:** As a blackjack player, I want to receive betting strategy recommendations based on the current count, so that I can optimize my betting decisions.

#### Acceptance Criteria

1. WHEN the True Count is less than 1, THE Card Counter Application SHALL display a betting recommendation of "Minimum Bet"
2. WHEN the True Count is between 1 and 2 (inclusive), THE Card Counter Application SHALL display a betting recommendation of "2x Minimum"
3. WHEN the True Count is between 2 and 3 (inclusive), THE Card Counter Application SHALL display a betting recommendation of "4x Minimum"
4. WHEN the True Count is greater than 3, THE Card Counter Application SHALL display a betting recommendation of "5x Minimum or More"
5. THE Card Counter Application SHALL update the Betting Strategy Display within 100 milliseconds when the True Count changes

### Requirement 6

**User Story:** As a user, I want to reset the counter to start tracking a new shoe, so that I can begin counting from a fresh state.

#### Acceptance Criteria

1. THE Card Counter Application SHALL provide a clearly labeled reset button accessible within 2 clicks from any screen
2. WHEN the User activates the Reset Action, THE Card Counter Application SHALL set the Running Count to zero within 50 milliseconds
3. WHEN the User activates the Reset Action, THE Card Counter Application SHALL clear all entries from the Card History Log within 50 milliseconds
4. WHEN the User activates the Reset Action, THE Card Counter Application SHALL reset all card depletion indicators to show full availability within 50 milliseconds
5. WHEN the User activates the Reset Action, THE Card Counter Application SHALL maintain the current Deck Configuration setting

### Requirement 7

**User Story:** As a card counter, I want to view a history log of all selected cards, so that I can verify my selections and identify any mistakes.

#### Acceptance Criteria

1. THE Card Counter Application SHALL display the Card History Log showing the most recent 20 card selections
2. WHEN a card is selected, THE Card Counter Application SHALL add an entry to the Card History Log within 100 milliseconds
3. THE Card Counter Application SHALL display each Card History Log entry with the card rank, suit, and timestamp
4. THE Card Counter Application SHALL provide a scrollable interface for the Card History Log when more than 20 cards have been selected
5. THE Card Counter Application SHALL display Card History Log entries in reverse chronological order with the most recent selection at the top

### Requirement 8

**User Story:** As a user, I want the application to have a clean, modern, and responsive interface, so that I can use it comfortably on different screen sizes and focus on counting without distraction.

#### Acceptance Criteria

1. THE Card Counter Application SHALL render all interface elements within 500 milliseconds of application launch
2. THE Card Counter Application SHALL maintain a minimum contrast ratio of 4.5:1 for all text elements against their backgrounds
3. THE Card Counter Application SHALL adapt the layout for screen widths between 768 pixels and 1920 pixels without horizontal scrolling
4. THE Card Counter Application SHALL use a consistent color scheme throughout all interface components
5. THE Card Counter Application SHALL provide visual spacing of at least 8 pixels between interactive elements

### Requirement 9

**User Story:** As a new user, I want clear instructions and tooltips within the application, so that I can learn how to use the card counter effectively without external documentation.

#### Acceptance Criteria

1. THE Card Counter Application SHALL display an instructions panel on first launch explaining the Hi-Lo counting system
2. WHEN the User hovers over the Running Count display for 1 second, THE Card Counter Application SHALL show a tooltip explaining the Running Count calculation
3. WHEN the User hovers over the True Count display for 1 second, THE Card Counter Application SHALL show a tooltip explaining the True Count calculation
4. WHEN the User hovers over the Betting Strategy Display for 1 second, THE Card Counter Application SHALL show a tooltip explaining the betting recommendation logic
5. THE Card Counter Application SHALL provide a help button that displays instructions when clicked

### Requirement 10

**User Story:** As a user, I want the application to handle errors gracefully, so that invalid actions do not crash the application or corrupt my counting session.

#### Acceptance Criteria

1. WHEN the User attempts to select a card that has been depleted, THE Card Counter Application SHALL display an error message for 2 seconds and prevent the selection
2. WHEN the User attempts to select a card while the Card Selection Interface is processing a previous selection, THE Card Counter Application SHALL queue the selection for processing after the current operation completes
3. IF the Card Counter Application encounters a calculation error, THEN THE Card Counter Application SHALL log the error and display a user-friendly error message without terminating the session
4. THE Card Counter Application SHALL validate all user inputs before processing to prevent invalid state transitions
5. WHEN an error occurs, THE Card Counter Application SHALL preserve the current Running Count, True Count, and Card History Log values

### Requirement 11

**User Story:** As a user, I want the application to be lightweight and performant, so that it runs smoothly without consuming excessive system resources.

#### Acceptance Criteria

1. THE Card Counter Application SHALL consume less than 150 megabytes of RAM during normal operation
2. THE Card Counter Application SHALL launch within 2 seconds on systems meeting minimum specifications
3. THE Card Counter Application SHALL maintain a frame rate of at least 30 frames per second during all user interactions
4. THE Card Counter Application SHALL process card selections with a latency of less than 100 milliseconds
5. THE Card Counter Application SHALL use less than 5 percent CPU utilization during idle state

### Requirement 12

**User Story:** As a user with accessibility needs, I want full keyboard navigation support, so that I can use the application without a mouse.

#### Acceptance Criteria

1. THE Card Counter Application SHALL allow navigation to all interactive elements using the Tab key
2. THE Card Counter Application SHALL provide visible focus indicators with at least 2 pixels border width for all focusable elements
3. WHEN the User presses the Escape key, THE Card Counter Application SHALL close any open modal dialogs or tooltips
4. THE Card Counter Application SHALL support card selection using keyboard shortcuts (number keys 1-9 for ranks, letter keys for suits)
5. THE Card Counter Application SHALL provide screen reader compatible labels for all interactive elements
