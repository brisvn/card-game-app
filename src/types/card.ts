export type AbilityType = 'Enhance' | 'Response' | 'Blitz' | 'Static';
export type CardType = 'Character' | 'Action' | 'Asset' | 'Attack' | 'Foundation' | 'Backup' | 'Token';
export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type CardFormat = 'Standard' | 'Legacy' | 'Retro' | 'Rochester' | 'Spotlight' | 'MHA' | 'Hero Too' | 'MetaVersus';
export type Zone = 'high' | 'mid' | 'low';

export interface Ability {
  id: string;
  type: AbilityType;
  cost: number;
  effect: string;
}

export interface Card {
  id: string;
  name: string;
  type: CardType;
  image?: string;
  rarity: Rarity;
  set?: string;
  formats: CardFormat[];
  
  // Universal properties for all cards
  difficulty: number;
  controlValue: number;
  blockModifier: number;
  traits: string[];
  abilities: Ability[];
  
  // Character-specific properties
  handsize?: number;
  health?: number;
  symbols?: string[];
  
  // Attack-specific properties
  speed?: number;
  damage?: number;
  zone?: Zone;
  
  // Block-specific properties
  blockZone?: Zone;
  
  // Backup-specific properties
  stamina?: number;
}