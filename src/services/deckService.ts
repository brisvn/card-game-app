export interface Deck {
    id: string;
    name: string;
    cards: string[]; // Array of card IDs
}

const decks: Deck[] = [];

export const createDeck = (name: string): Deck => {
    const newDeck: Deck = {
        id: Date.now().toString(),
        name,
        cards: [],
    };
    decks.push(newDeck);
    return newDeck;
};

export const getDecks = (): Deck[] => {
    return decks;
};

export const deleteDeck = (deckId: string): boolean => {
    const initialLength = decks.length;
    const updatedDecks = decks.filter(deck => deck.id !== deckId);
    decks.length = 0; // Clear the original array
    decks.push(...updatedDecks); // Push the filtered decks back
    return initialLength !== decks.length;
};