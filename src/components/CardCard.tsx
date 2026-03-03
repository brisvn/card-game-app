import React, { useState } from 'react';
import SymbolIcon from './SymbolIcon';
import { Card } from '../types/card';

interface CardCardProps {
  card: Card;
  onCardClick?: (card: Card) => void;
  hideDetails?: boolean;
  hideImage?: boolean;
  onAdd?: (card: Card) => void;
  onRemove?: (card: Card) => void;
  showAddButton?: boolean;
  showRemoveButton?: boolean;
  addButtonTitle?: string;
  removeButtonTitle?: string;
  style?: React.CSSProperties;
}

const CardCard: React.FC<CardCardProps> = ({ card, onCardClick, hideDetails, hideImage, onAdd, onRemove, showAddButton, showRemoveButton, addButtonTitle, removeButtonTitle, style }) => {
  const [hovered, setHovered] = useState(false);
  // Always show add/remove buttons if showAddButton/showRemoveButton is true (for deck grid)
  if (hideDetails) {
    return (
      <div
        style={{ position: 'relative', width: 120, ...style }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={card.imageUrl || card.image}
          alt={card.name}
          className="card-image"
          style={{ width: '100%', maxWidth: 120, borderRadius: 8, display: 'block' }}
          onClick={() => onCardClick?.(card)}
        />
        {showAddButton && onAdd && (
          <button
            className="deckbuilder-add-btn-fab"
            onClick={e => { e.stopPropagation(); onAdd(card); }}
            title={addButtonTitle || 'Add to Deck'}
            style={{ position: 'absolute', left: 4, top: 4, width: 28, height: 28, borderRadius: '50%', fontSize: '1.2rem', fontWeight: 900, background: '#2563eb', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3, cursor: 'pointer', opacity: 1, pointerEvents: 'auto', transition: 'opacity 0.18s', padding: 0 }}
          >
            +
          </button>
        )}
        {showRemoveButton && onRemove && (
          <button
            className="deckbuilder-remove-btn-fab"
            onClick={e => { e.stopPropagation(); onRemove(card); }}
            title={removeButtonTitle || 'Remove card'}
            style={{ position: 'absolute', right: 4, bottom: 8, width: 32, height: 32, borderRadius: '50%', fontSize: '2rem', fontWeight: 900, background: '#ef233c', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, zIndex: 2, cursor: 'pointer', opacity: 1, pointerEvents: 'auto', transition: 'opacity 0.18s', padding: 0 }}
          >
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', fontSize: '1.6rem', lineHeight: 1 }}>-</span>
          </button>
        )}
      </div>
    );
  }
  return (
    <div
      className="card-card"
      onClick={() => onCardClick?.(card)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
        padding: 20,
        margin: '0 auto',
        maxWidth: 320,
        minHeight: 420,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'box-shadow 0.2s',
        position: 'relative',
        ...style,
      }}
    >
      {/* Symbol icons row */}
      {card.symbols && card.symbols.length > 0 && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          {card.symbols.map((sym, i) => (
            <SymbolIcon key={i} symbol={sym} size={22} />
          ))}
        </div>
      )}
      {showAddButton && onAdd && (
        <button
          className="deckbuilder-add-btn-fab"
          onClick={e => { e.stopPropagation(); onAdd(card); }}
          title={addButtonTitle || 'Add to Deck'}
          style={{ position: 'absolute', right: 12, bottom: 12, width: 36, height: 36, borderRadius: '50%', fontSize: '1.7rem', fontWeight: 900, background: '#2b2d42', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, cursor: 'pointer', opacity: hovered ? 1 : 0, pointerEvents: hovered ? 'auto' : 'none', transition: 'opacity 0.18s', padding: 0 }}
        >
          +
        </button>
      )}
      {showRemoveButton && onRemove && (
        <button
          className="deckbuilder-remove-btn-fab"
          onClick={e => { e.stopPropagation(); onRemove(card); }}
          title={removeButtonTitle || 'Remove card'}
          style={{ position: 'absolute', right: 12, bottom: 12, width: 36, height: 36, borderRadius: '50%', fontSize: '2rem', fontWeight: 900, background: '#ef233c', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, zIndex: 2, cursor: 'pointer', opacity: hovered ? 1 : 0, pointerEvents: hovered ? 'auto' : 'none', transition: 'opacity 0.18s', padding: 0 }}
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', fontSize: '1.6rem', lineHeight: 1 }}>-</span>
        </button>
      )}
      {!hideImage && (card.imageUrl || card.image) ? (
        <img
          src={card.imageUrl || card.image}
          alt={card.name}
          className="card-image"
          style={{ width: '100%', maxWidth: 220, borderRadius: 8, marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        />
      ) : null}
      <h3 style={{ margin: '8px 0 4px', fontSize: 22, textAlign: 'center' }}>{card.name}</h3>
      <p className="card-type" style={{ color: '#666', margin: 0, fontSize: 15 }}>Type: {card.type}</p>
      <div className="card-stats" style={{ display: 'flex', gap: 12, margin: '10px 0' }}>
        <span style={{ fontWeight: 500, color: '#1976d2' }}>Diff: {card.difficulty ?? 'N/A'}</span>
        <span style={{ fontWeight: 500, color: '#388e3c' }}>Ctrl: {card.controlValue ?? 'N/A'}</span>
        <span style={{ fontWeight: 500, color: '#d32f2f' }}>Block: {card.blockModifier ?? 'N/A'}</span>
      </div>
      {card.traits.length > 0 && (
        <p className="card-traits" style={{ fontSize: 14, color: '#444', margin: '6px 0' }}>Traits: {card.traits.join(', ')}</p>
      )}
      {card.abilities.length > 0 && (
        <div className="card-abilities" style={{ width: '100%' }}>
          <p style={{ fontWeight: 600, margin: '10px 0 4px' }}>Abilities:</p>
          <ul style={{ paddingLeft: 18, margin: 0 }}>
            {card.abilities.map((ability, idx) => (
              <li key={idx} style={{ marginBottom: 6 }}>
                <strong>{ability.type}</strong>
                {ability.cost > 0 && <span className="cost" style={{ marginLeft: 4, color: '#888' }}>(Cost: {ability.cost})</span>}
                <div style={{ fontSize: 14, color: '#333', marginTop: 2 }}>{ability.effect}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CardCard;

