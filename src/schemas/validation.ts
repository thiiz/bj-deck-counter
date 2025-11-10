/**
 * Zod validation schemas for runtime type checking
 */

import { z } from 'zod'

/**
 * Schema for validating card IDs
 * Format: {suit}_{rank}
 */
export const CardIdSchema = z
    .string()
    .regex(
        /^(spades|hearts|diamonds|clubs)_(A|[2-9]|10|J|Q|K)$/,
        'Invalid card ID format'
    )

/**
 * Schema for validating deck count (1-8 decks)
 */
export const DeckCountSchema = z.number().int().min(1).max(8)

/**
 * Schema for validating suit
 */
export const SuitSchema = z.enum(['spades', 'hearts', 'diamonds', 'clubs'])

/**
 * Schema for validating rank
 */
export const RankSchema = z.enum([
    'A',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    'J',
    'Q',
    'K'
])

/**
 * Schema for validating count value
 */
export const CountValueSchema = z.union([
    z.literal(-1),
    z.literal(0),
    z.literal(1)
])

/**
 * Schema for validating card history entry
 */
export const CardHistoryEntrySchema = z.object({
    id: z.string().uuid(),
    cardId: CardIdSchema,
    rank: z.string(),
    suit: z.string(),
    timestamp: z.number().positive(),
    countValue: CountValueSchema
})

/**
 * Schema for validating error state
 */
export const ErrorStateSchema = z.object({
    message: z.string(),
    type: z.enum(['card_depleted', 'calculation_error', 'validation_error']),
    timestamp: z.number().positive()
})

/**
 * Schema for validating the entire application state
 */
export const AppStateSchema = z.object({
    deckCount: DeckCountSchema,
    runningCount: z.number().int(),
    selectedCards: z.map(CardIdSchema, z.number().int().min(0)),
    cardHistory: z.array(CardHistoryEntrySchema),
    showInstructions: z.boolean(),
    error: ErrorStateSchema.nullable()
})
