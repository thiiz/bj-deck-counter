const suits = ['hearts', 'diamonds', 'clubs', 'spades']
const values = [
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
]

function App() {
    const deck = suits.flatMap((suit) =>
        values.map((value) => `${suit}_${value}`)
    )

    return (
        <div className="w-full p-1">
            <div className="grid grid-cols-12 gap-2">
                {deck.map((card, index) => (
                    <img
                        key={index}
                        src={`/decks/${card}.png`}
                        alt={card}
                        className="w-full h-auto"
                    />
                ))}
            </div>
        </div>
    )
}

export default App
