import React from 'react';
import { Deck } from '../types/deck';
import CardCard from './CardCard';

interface DeckListProps {
  deck: Deck;
}

const DeckList: React.FC<DeckListProps> = ({ deck }) => {
  return (
    <div>
      <h2>{deck.name}</h2>
      <ul>
        {deck.cards.map(card => (
          <li key={card.id}>
            <CardCard card={card} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DeckList;