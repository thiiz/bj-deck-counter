# Accessibility Features

This document outlines the accessibility features implemented in the Blackjack Card Counter application to ensure WCAG 2.1 AA compliance and provide an inclusive user experience.

## Overview

The application has been designed with accessibility as a core principle, implementing comprehensive support for:

- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation
- High contrast visual design
- ARIA live regions for dynamic content
- Semantic HTML structure

## Implemented Features

### 1. ARIA Labels and Descriptions

All interactive elements have appropriate ARIA labels:

#### Card Buttons

- `aria-label`: Descriptive label including card rank, suit, and availability status
- `aria-description`: Additional context about selection state
- `aria-pressed`: Indicates if card has been selected
- `aria-disabled`: Indicates if card is depleted

#### Count Displays

- `role="region"`: Marks each count display as a landmark region
- `aria-label`: Identifies each count display (Running Count, True Count, Decks Remaining)
- `aria-labelledby` and `aria-describedby`: Links labels to values for screen readers
- Screen reader-only text provides context (positive/negative/neutral)

#### Betting Strategy

- `role="region"`: Marks betting recommendation as a landmark
- `aria-label`: Identifies the betting strategy section
- Screen reader announcements for recommendation changes

#### Card History

- `role="log"`: Identifies the history as a live log region
- `aria-labelledby`: Links to the "Card History" heading
- `role="listitem"`: Each history entry is marked as a list item
- `aria-label`: Each entry has a descriptive label

#### Controls

- `role="region"`: Groups control elements
- `aria-labelledby`: Links to section heading
- `aria-describedby`: Provides additional context for keyboard shortcuts

### 2. Keyboard Navigation

Full keyboard support has been implemented:

#### Tab Order

- Logical tab order through all interactive elements
- Skip-to-main-content link appears on first Tab press
- Depleted cards are removed from tab order (`tabIndex={-1}`)

#### Keyboard Shortcuts

- `Tab`: Navigate between interactive elements
- `Enter` / `Space`: Select focused card
- `Ctrl+R` / `Cmd+R`: Reset shoe (with confirmation)
- `F1` / `?`: Open help instructions
- `Escape`: Close dialogs and modals

#### Focus Indicators

- 2px blue ring on all focusable elements
- High contrast focus indicators (4.5:1 minimum)
- Custom focus styles for better visibility
- Focus visible only for keyboard navigation (`:focus-visible`)

### 3. ARIA Live Regions

Dynamic content updates are announced to screen readers:

#### Count Updates

- `aria-live="polite"`: Announces count changes without interrupting
- `aria-atomic="true"`: Reads entire announcement
- Announces running count, true count, and decks remaining together

#### Betting Recommendations

- `aria-live="polite"`: Announces betting strategy changes
- Provides context about multiplier and recommendation

#### Error Messages

- `aria-live="assertive"`: Immediately announces errors
- `role="alert"`: Marks error toast as an alert
- Includes error type description for screen readers

#### Card History

- `aria-live="polite"`: Announces new card selections
- `aria-relevant="additions"`: Only announces new entries
- `aria-atomic="false"`: Reads only new content

### 4. Screen Reader Announcements

Comprehensive screen reader support:

#### Count Changes

Format: "Count updated. Running count: [+/-]X (positive/negative/neutral). True count: [+/-]X.X. Decks remaining: X.X."

#### Betting Recommendations

Format: "Betting recommendation: [label]. Bet [multiplier] of your minimum bet."

#### Error Messages

Format: "[Error type]: [Error message]"

- Card depleted: "Warning: Card depleted. [message]"
- Calculation error: "Error: Calculation error. [message]"
- Validation error: "Warning: Validation error. [message]"

#### Card History

Format: "[Rank] of [suit], count value [plus/minus] [value], selected [time] ago"

### 5. Semantic HTML

Proper semantic structure:

#### Landmarks

- `<header role="banner">`: Application header
- `<main role="main">`: Main content area
- `<aside role="complementary">`: Sidebar with controls and history
- `<nav>`: Navigation elements (if applicable)

#### Headings

- Logical heading hierarchy (h1 → h2 → h3)
- Descriptive heading text
- Headings used for structure, not styling

#### Lists

- Card history uses proper list semantics
- Deck selector buttons grouped with `role="group"`

### 6. Tooltip Accessibility

All tooltips are keyboard accessible:

#### Implementation

- Radix UI Tooltip component (built-in accessibility)
- Keyboard trigger: Focus on element for 1 second
- Escape key closes tooltips
- `aria-describedby` links tooltip to trigger element

#### Tooltip Content

- Running Count: Explains Hi-Lo system calculation
- True Count: Explains normalization by decks remaining
- Decks Remaining: Explains calculation method
- Betting Strategy: Explains recommendation thresholds

### 7. Visual Design

High contrast and clear visual design:

#### Color Contrast

- Text contrast ratio: 4.5:1 minimum (WCAG AA)
- Large text contrast: 3:1 minimum
- Focus indicators: High contrast blue (#3b82f6)

#### Color Coding

- Not the only means of conveying information
- Supplemented with text labels and symbols
- Screen reader announcements include status

#### Typography

- Minimum font size: 14px (body text)
- Large count displays: 36-48px
- Clear, readable font (system-ui)

### 8. Skip Links

Skip-to-main-content link for keyboard users:

#### Implementation

- Hidden off-screen by default
- Appears on focus (first Tab press)
- Jumps directly to main content
- Bypasses header and navigation

### 9. Form Controls

Accessible form controls:

#### Deck Selector

- Grouped with `role="group"`
- Labeled with `aria-labelledby`
- Current selection announced with `aria-live="polite"`
- Each button has descriptive `aria-label`

#### Reset Button

- Clear label and description
- Keyboard shortcut announced
- Confirmation dialog before action

### 10. Modal Dialogs

Accessible modal dialogs:

#### Instructions Modal

- Focus trapped within modal
- Escape key closes modal
- Focus returns to trigger on close
- Proper ARIA attributes (`aria-describedby`)

#### Confirmation Dialogs

- Alert role for important confirmations
- Clear action buttons
- Keyboard navigation support

## Testing Recommendations

### Screen Reader Testing

1. **NVDA (Windows)**: Test all interactive elements and announcements
2. **JAWS (Windows)**: Verify compatibility with enterprise screen reader
3. **VoiceOver (macOS)**: Test on Mac platform
4. **TalkBack (Android)**: Test mobile responsiveness (if applicable)

### Keyboard Navigation Testing

1. Tab through entire application
2. Verify logical tab order
3. Test all keyboard shortcuts
4. Ensure no keyboard traps
5. Verify focus indicators are visible

### Automated Testing

1. **axe DevTools**: Run automated accessibility audit
2. **Lighthouse**: Check accessibility score (target: 100)
3. **WAVE**: Verify no accessibility errors

### Manual Testing Checklist

- [ ] All images have alt text
- [ ] All form inputs have labels
- [ ] All buttons have accessible names
- [ ] Color is not the only means of conveying information
- [ ] Focus order is logical
- [ ] Focus indicators are visible
- [ ] Keyboard shortcuts work as expected
- [ ] Screen reader announces all dynamic content
- [ ] Modals trap focus appropriately
- [ ] Skip links work correctly

## WCAG 2.1 AA Compliance

### Perceivable

- ✅ 1.1.1 Non-text Content: All images have alt text
- ✅ 1.3.1 Info and Relationships: Semantic HTML and ARIA
- ✅ 1.4.1 Use of Color: Not sole means of conveying information
- ✅ 1.4.3 Contrast (Minimum): 4.5:1 ratio for text
- ✅ 1.4.11 Non-text Contrast: 3:1 for UI components

### Operable

- ✅ 2.1.1 Keyboard: All functionality available via keyboard
- ✅ 2.1.2 No Keyboard Trap: No keyboard traps present
- ✅ 2.4.1 Bypass Blocks: Skip-to-main-content link
- ✅ 2.4.3 Focus Order: Logical focus order
- ✅ 2.4.7 Focus Visible: Visible focus indicators

### Understandable

- ✅ 3.1.1 Language of Page: HTML lang attribute
- ✅ 3.2.1 On Focus: No unexpected context changes
- ✅ 3.2.2 On Input: No unexpected context changes
- ✅ 3.3.1 Error Identification: Clear error messages
- ✅ 3.3.2 Labels or Instructions: All inputs labeled

### Robust

- ✅ 4.1.2 Name, Role, Value: All elements have proper ARIA
- ✅ 4.1.3 Status Messages: ARIA live regions for updates

## Known Limitations

1. **Card Grid Complexity**: The 13×4 card grid may be challenging for screen reader users. Consider adding a simplified list view option in future iterations.

2. **Visual-Only Indicators**: Some visual feedback (hover effects, animations) are not available to screen reader users, but equivalent information is provided through ARIA announcements.

3. **Rapid Updates**: During rapid card selection, screen reader announcements may queue up. This is mitigated by using `aria-live="polite"` instead of `assertive`.

## Future Enhancements

1. **High Contrast Mode**: Add support for Windows High Contrast Mode
2. **Reduced Motion**: Respect `prefers-reduced-motion` media query
3. **Font Scaling**: Ensure layout works with 200% text zoom
4. **Alternative Views**: Provide list view for card selection
5. **Voice Commands**: Consider voice input for card selection

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
- [Radix UI Accessibility](https://www.radix-ui.com/primitives/docs/overview/accessibility)

## Contact

For accessibility issues or suggestions, please open an issue in the project repository.
