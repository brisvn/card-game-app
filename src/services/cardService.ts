import { Card, Ability } from '../types/card';
import cardsData from '../cards-data.json';

// Generate card data from the scraped/imported data
const mockCards: Card[] = cardsData.map((cardData: any, index: number) => ({
  id: cardData.id || String(index + 1),
  name: cardData.name || cardData.title || 'Unknown Card',
  type: cardData.type || 'Action',
  image: cardData.imageUrl || cardData.image || '',
  rarity: cardData.rarity || 'common',
  set: cardData.set || '',
  formats: cardData.formats || [],
  
  // Universal properties
  difficulty: cardData.difficulty || 0,
  controlValue: cardData.control || 0,
  blockModifier: cardData.block || 0,
  traits: cardData.traits || [],
  abilities: cardData.abilities || [],
  
  // Character-specific properties
  handsize: cardData.handsize,
  health: cardData.health || cardData.vitality,
  symbols: cardData.symbols,
  
  // Attack-specific properties
  speed: cardData.speed,
  damage: cardData.damage,
  zone: cardData.zone,
  
  // Block-specific properties
  blockZone: cardData.blockZone,
  
  // Backup-specific properties
  stamina: cardData.stamina,
}));

// Fallback: Original mock card data for UniVersus (kept for reference)
const originalMockCards: Card[] = [
    // CHARACTER CARDS
    {
        id: '1',
        name: 'Akira',
        type: 'Character',
        image: 'https://images.unsplash.com/photo-1614512785307-c8705b9c2e32?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 2,
        blockModifier: 1,
        traits: ['Human', 'Warrior'],
        abilities: [
            {
                id: 'akira-1',
                type: 'Static',
                cost: 0,
                effect: 'This character attacks first each turn'
            },
            {
                id: 'akira-2',
                type: 'Enhance',
                cost: 1,
                effect: '+2 Attack until end of turn'
            }
        ],
        handsize: 5,
        health: 8,
        symbols: ['Red', 'Yellow'],
    },
    {
        id: '2',
        name: 'Rei Sakura',
        type: 'Character',
        image: 'https://images.unsplash.com/photo-1578926314433-d36b65c2b75e?w=300&h=400&fit=crop',
        difficulty: 3,
        controlValue: 3,
        blockModifier: 0,
        traits: ['Human', 'Mage'],
        abilities: [
            {
                id: 'rei-1',
                type: 'Static',
                cost: 0,
                effect: 'When you play an Action, draw a card'
            }
        ],
        handsize: 6,
        health: 6,
        symbols: ['Blue', 'Purple'],
    },
    {
        id: '3',
        name: 'Kaito Storm',
        type: 'Character',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=400&fit=crop',
        difficulty: 4,
        controlValue: 3,
        blockModifier: 2,
        traits: ['Human', 'Knight'],
        abilities: [
            {
                id: 'kaito-1',
                type: 'Static',
                cost: 0,
                effect: 'Reduce damage by 1 each turn'
            },
            {
                id: 'kaito-2',
                type: 'Response',
                cost: 1,
                effect: 'When opponent attacks, gain +1 Block'
            }
        ],
        handsize: 4,
        health: 10,
        symbols: ['White', 'Gray'],
    },
    {
        id: '4',
        name: 'Shadow Kitsune',
        type: 'Character',
        image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=300&h=400&fit=crop',
        difficulty: 3,
        controlValue: 2,
        blockModifier: 1,
        traits: ['Yokai', 'Rogue'],
        abilities: [
            {
                id: 'shadow-1',
                type: 'Static',
                cost: 0,
                effect: 'Can block 1 additional time per turn'
            },
            {
                id: 'shadow-2',
                type: 'Blitz',
                cost: 2,
                effect: 'Deal 3 damage to target opponent'
            }
        ],
        handsize: 5,
        health: 5,
        symbols: ['Black', 'Purple'],
    },
    
    // ACTION CARDS
    {
        id: '5',
        name: 'Swift Strike',
        type: 'Action',
        image: 'https://images.unsplash.com/photo-1511640891486-a01980e01a18?w=300&h=400&fit=crop',
        difficulty: 1,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Attack', 'Instant'],
        abilities: [
            {
                id: 'swift-1',
                type: 'Enhance',
                cost: 0,
                effect: '+3 Attack for this turn'
            }
        ],
    },
    {
        id: '6',
        name: 'Tactical Retreat',
        type: 'Action',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
        difficulty: 1,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Defensive', 'Instant'],
        abilities: [
            {
                id: 'tactical-1',
                type: 'Enhance',
                cost: 0,
                effect: 'Block up to 3 damage this turn'
            }
        ],
    },
    {
        id: '7',
        name: 'Mystical Surge',
        type: 'Action',
        image: 'https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 2,
        blockModifier: 0,
        traits: ['Magic', 'Instant'],
        abilities: [
            {
                id: 'mystical-1',
                type: 'Enhance',
                cost: 1,
                effect: 'Draw 2 cards'
            }
        ],
    },
    
    // ATTACK CARDS
    {
        id: '8',
        name: 'Power Slam',
        type: 'Attack',
        image: 'https://images.unsplash.com/photo-1614512785307-c8705b9c2e32?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 2,
        blockModifier: 0,
        traits: ['Physical', 'Strong'],
        abilities: [
            {
                id: 'power-1',
                type: 'Static',
                cost: 0,
                effect: 'Stun - Opponent cannot act next turn'
            }
        ],
        speed: 2,
        damage: 5,
    },
    {
        id: '9',
        name: 'Lightning Bolt',
        type: 'Attack',
        image: 'https://images.unsplash.com/photo-1511640891486-a01980e01a18?w=300&h=400&fit=crop',
        difficulty: 1,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Magic', 'Fast'],
        abilities: [],
        speed: 4,
        damage: 3,
    },
    {
        id: '10',
        name: 'Shadow Pierce',
        type: 'Attack',
        image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=300&h=400&fit=crop',
        difficulty: 3,
        controlValue: 2,
        blockModifier: 0,
        traits: ['Shadow', 'Piercing'],
        abilities: [
            {
                id: 'shadow-pierce-1',
                type: 'Static',
                cost: 0,
                effect: 'Ignore 2 Block this turn'
            }
        ],
        speed: 3,
        damage: 4,
    },
    
    // ASSET CARDS
    {
        id: '11',
        name: 'Sword of Dawn',
        type: 'Asset',
        image: 'https://images.unsplash.com/photo-1599599810694-a5d6d80fb6b0?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 2,
        blockModifier: 0,
        traits: ['Weapon', 'Equipment'],
        abilities: [
            {
                id: 'sword-1',
                type: 'Static',
                cost: 0,
                effect: '+2 Attack while in play'
            }
        ],
    },
    {
        id: '12',
        name: 'Ancient Tome',
        type: 'Asset',
        image: 'https://images.unsplash.com/photo-1578926314433-d36b65c2b75e?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Magic', 'Knowledge'],
        abilities: [
            {
                id: 'tome-1',
                type: 'Response',
                cost: 1,
                effect: 'Look at top 3 cards of your deck'
            }
        ],
    },
    
    // BACKUP CARDS
    {
        id: '13',
        name: 'Stone Defender',
        type: 'Backup',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=400&fit=crop',
        difficulty: 1,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Stone', 'Guardian'],
        abilities: [
            {
                id: 'stone-1',
                type: 'Static',
                cost: 0,
                effect: 'Grant +1 Block to your character'
            }
        ],
        stamina: 3,
    },
    {
        id: '14',
        name: 'Wise Mentor',
        type: 'Backup',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 2,
        blockModifier: 0,
        traits: ['Human', 'Advisor'],
        abilities: [
            {
                id: 'mentor-1',
                type: 'Static',
                cost: 0,
                effect: 'When you play an Action, reduce its cost by 1'
            }
        ],
        stamina: 2,
    },
    
    // FOUNDATION CARDS
    {
        id: '15',
        name: 'Sacred Ground',
        type: 'Foundation',
        image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=300&h=400&fit=crop',
        difficulty: 1,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Holy', 'Land'],
        abilities: [
            {
                id: 'sacred-1',
                type: 'Static',
                cost: 0,
                effect: 'Grant your character +1 Block'
            }
        ],
    },
    {
        id: '16',
        name: 'Cursed Grounds',
        type: 'Foundation',
        image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=300&h=400&fit=crop',
        difficulty: 2,
        controlValue: 1,
        blockModifier: 0,
        traits: ['Dark', 'Land'],
        abilities: [
            {
                id: 'cursed-1',
                type: 'Static',
                cost: 0,
                effect: 'Opponent loses 1 Health each turn'
            }
        ],
    },
    
    // TOKEN CARDS
    {
        id: '17',
        name: 'Spirit Token',
        type: 'Token',
        image: 'https://images.unsplash.com/photo-1550258987-920a541d346d?w=300&h=400&fit=crop',
        difficulty: 0,
        controlValue: 0,
        blockModifier: 0,
        traits: ['Spirit', 'Token'],
        abilities: [],
    },
    {
        id: '18',
        name: 'Elemental Token',
        type: 'Token',
        image: 'https://images.unsplash.com/photo-1614512785307-c8705b9c2e32?w=300&h=400&fit=crop',
        difficulty: 0,
        controlValue: 0,
        blockModifier: 0,
        traits: ['Elemental', 'Token', 'Magic'],
        abilities: [],
    },
];

export const getAllCards = async (): Promise<Card[]> => {
    // Return mock data instead of fetching from API
    return Promise.resolve(mockCards);
};

export const searchCards = async (query: string): Promise<Card[]> => {
    return Promise.resolve(
        mockCards.filter(card =>
            card.name.toLowerCase().includes(query.toLowerCase()) ||
            card.traits.join(' ').toLowerCase().includes(query.toLowerCase()) ||
            card.abilities.map(a => a.effect).join(' ').toLowerCase().includes(query.toLowerCase())
        )
    );
};