import React, { useState } from 'react';
import { Card } from '../types/card';
import '../styles/cardImage.css';


interface CardImageProps {
  card: Card;
  onAddCard?: (card: Card) => void;
  size?: 'small' | 'medium' | 'large';
  showAddButton?: boolean;
  addDisabled?: boolean;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onDragEnd?: (e: React.DragEvent) => void;
  className?: string;
  style?: React.CSSProperties;
}

const CardImage: React.FC<CardImageProps> = (props) => {
  const {
    card,
    onAddCard,
    size = 'medium',
    showAddButton = false,
    addDisabled = false,
    draggable = false,
    onDragStart,
    onDragEnd,
    className = '',
    style = {},
  } = props;
  const [showPopup, setShowPopup] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });

const CardImage: React.FC<CardImageProps> = (props) => {
  const {
    card,
    onAddCard,
    size = 'medium',
    showAddButton = false,
    addDisabled = false,
    draggable = false,
    onDragStart,
    onDragEnd,
    className = '',
    style = {}, // Default to an empty object to prevent 'style is not defined' error
  } = props;
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPopupPosition({
      x: rect.right + 10,
      y: rect.top,
    });
    setShowPopup(true);
  };

  const handleMouseLeave = () => {
    setShowPopup(false);
  };

  const fallbackImage =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="400"%3E%3Crect width="300" height="400" fill="%23e2e8f0"/%3E%3Ctext x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="sans-serif" font-size="14" fill="%2364748b"%3E' +
    encodeURIComponent(card.name) +
    '%3C/text%3E%3C/svg%3E';

  return (
    <div
      className={`card-image-container size-${size} ${className}`}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      {...(style ? { style } : {})}
    >
      <div
        className="card-image-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={card.image || fallbackImage}
          alt={card.name}
          className="card-image"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImage;
          }}
        />
        {showAddButton && (
          <button
            className="card-image-add-btn"
            onClick={() => onAddCard?.(card)}
            title={addDisabled ? "Max 4 copies" : "Add to deck"}
            disabled={addDisabled}
            style={addDisabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
          >
            +
          </button>
        )}
      </div>

      {showPopup && (
        <div
          className="card-popup"
          style={{
            left: `${popupPosition.x}px`,
            top: `${popupPosition.y}px`,
          }}
        >
          <div className="popup-content">
            <h3 className="popup-title">{card.name}</h3>
            <p className="popup-type">{card.type}</p>
            
            <div className="popup-stats">
              <span className="stat">Diff: {card.difficulty}</span>
              <span className="stat">Ctrl: {card.controlValue}</span>
              <span className="stat">Block: {card.blockModifier}</span>
              {card.health !== undefined && <span className="stat">HP: {card.health}</span>}
              {card.handsize !== undefined && <span className="stat">Hand: {card.handsize}</span>}
              {card.stamina !== undefined && <span className="stat">Stam: {card.stamina}</span>}
              {card.damage !== undefined && <span className="stat">DMG: {card.damage}</span>}
              {card.speed !== undefined && <span className="stat">SPD: {card.speed}</span>}
            </div>
            
            {card.traits.length > 0 && (
              <div className="popup-traits">
                <strong>Traits:</strong> {card.traits.join(', ')}
              </div>
            )}
            
            {card.abilities.length > 0 && (
              <div className="popup-abilities">
                <strong>Abilities:</strong>
                <ul>
                  {card.abilities.map((ability, idx) => (
                    <li key={idx}>
                      <span className="ability-type">{ability.type}</span>
                      {ability.cost > 0 && <span className="ability-cost">{ability.cost}</span>}
                      <span className="ability-effect">{ability.effect}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
// removed extraneous closing brace