/**
 * Card type definitions for the Blackjack Card Counter
 */

export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs'
export type Rank =
    | 'A'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10'
    | 'J'
    | 'Q'
    | 'K'
export type CountValue = -1 | 0 | 1

/**
 * Represents a single card in the deck
 */
export interface Card {
    id: string // e.g., "spades_A"
    suit: Suit
    rank: Rank
    countValue: CountValue
    imagePath: string
}
