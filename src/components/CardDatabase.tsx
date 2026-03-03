import React, { useEffect, useState } from 'react';
import { getAllCards } from '../services/cardService';
import CardCard from './CardCard';

const CardDatabase: React.FC = () => {
    const [cards, setCards] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCards = async () => {
            try {
                const allCards = await getAllCards();
                setCards(allCards);
            } catch (error) {
                console.error('Failed to load cards:', error);
            }
        };
        fetchCards();
    }, []);

    const filteredCards = cards.filter(card =>
        card.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
            <h1 style={{ textAlign: 'center', marginBottom: 24 }}>Card Database</h1>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
                <input
                    type="text"
                    placeholder="Search cards..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        padding: '10px 16px',
                        borderRadius: 8,
                        border: '1px solid #ccc',
                        fontSize: 18,
                        width: 350,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                    }}
                />
            </div>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24
            }}>
                {filteredCards.map(card => (
                    <CardCard key={card.id} card={card} />
                ))}
            </div>
        </div>
    );
};

export default CardDatabase;