
import React, { useEffect, useState } from 'react';
import { Card } from '../types/card';
import { getAllCards } from '../services/cardService';
import CardCard from './CardCard';
import SymbolIcon from './SymbolIcon';
import '../styles/deckBuilder.css';

interface DeckCard extends Card {
  quantity: number;
}

const DeckBuilder: React.FC = () => {
  const [allCards, setAllCards] = useState<Card[]>([]);
  const [deckCards, setDeckCards] = useState<DeckCard[]>([]);
  const [startingCharacter, setStartingCharacter] = useState<Card | null>(null);
  const [deckName, setDeckName] = useState('');
  const [search, setSearch] = useState('');
  const [filterTypes, setFilterTypes] = useState<string[]>([]);
  const [filterDiffMin, setFilterDiffMin] = useState<string>('');
  const [filterDiffMax, setFilterDiffMax] = useState<string>('');
  // const [filterSymbols, setFilterSymbols] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [showAllSymbols, setShowAllSymbols] = useState(false);

  useEffect(() => {
    getAllCards().then(setAllCards);
  }, []);

  // Validation
  const [mainSymbol, setMainSymbol] = useState<string | null>(null);
  useEffect(() => {
    const newWarnings: string[] = [];
    let computedMainSymbol: string | null = null;
    if (!startingCharacter) newWarnings.push('You must select a starting character.');
    const total = deckCards.reduce((sum, c) => sum + c.quantity, 0);
    if (total < 60) newWarnings.push('Deck must have at least 60 cards (excluding character).');
    // Main symbol logic
    if (startingCharacter) {
      const charSymbols = new Set(startingCharacter.symbols || []);
      // Find main symbol (most common among deck cards)
      const symbolCounts: Record<string, number> = {};
      deckCards.forEach(card => {
        (card.symbols || []).forEach(sym => {
          symbolCounts[sym] = (symbolCounts[sym] || 0) + 1;
        });
      });
      let main = '';
      let max = 0;
      Object.entries(symbolCounts).forEach(([sym, count]) => {
        if (count > max && charSymbols.has(sym)) {
          main = sym;
          max = count;
        }
      });
      computedMainSymbol = main || null;
      if (!main && deckCards.length > 0) newWarnings.push('Deck must have a main symbol that is on the starting character.');
      // Validate all cards
      const illegal = deckCards.filter(card => {
        if (!card.symbols) return true;
        // Allow infinity symbol in any deck
        if (card.symbols.map(s => s.replace(/^at_/, '').toLowerCase()).includes('infinity')) return false;
        if (card.symbols.includes(main)) return false;
        // attune exception
        const attune = card.symbols.find(s => s.startsWith('at_'));
        if (attune) {
          const attuneName = attune.slice(3);
          if ([...charSymbols].includes(attuneName)) return false;
        }
        return true;
      });
      if (illegal.length > 0) newWarnings.push('All cards must have the main symbol or be attuned to a symbol on the starting character.');
    }
    setMainSymbol(computedMainSymbol);
    setWarnings(newWarnings);
  }, [deckCards, startingCharacter]);

  // Add/remove logic
  const addCard = (card: Card) => {
    if (card.type === 'Character') {
      setStartingCharacter(card);
      return;
    }
    setDeckCards(prev => {
      const found = prev.find(c => c.id === card.id);
      if (found) {
        return prev.map(c => c.id === card.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...card, quantity: 1 }];
    });
  };
  // Remove one copy at a time; if quantity is 1, remove the card
  const removeCard = (id: string) => setDeckCards(prev => {
    const found = prev.find(c => c.id === id);
    if (!found) return prev;
    if (found.quantity > 1) {
      return prev.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
    }
    return prev.filter(c => c.id !== id);
  });

  // Filter/search

  // Helper to check if a card is legal for the current deck
  function isCardLegal(card: Card, mainSymbol: string | null, startingCharacter: Card | null): boolean {
    if (!startingCharacter || card.type === 'Character') return true;
    if (!mainSymbol) return false;
    if (card.symbols && card.symbols.map(s => s.replace(/^at_/, '').toLowerCase()).includes('infinity')) return true;
    if (card.symbols && card.symbols.includes(mainSymbol)) return true;
    // attune exception
    if (card.symbols) {
      const attune = card.symbols.find(s => s.startsWith('at_'));
      if (attune) {
        const attuneName = attune.slice(3);
        if ((startingCharacter.symbols || []).includes(attuneName)) return true;
      }
    }
    return false;
  }

  const NON_CHAR_TYPES = ['Attack', 'Action', 'Foundation', 'Asset', 'Backup'] as const;

  const filtered = allCards.filter(card => {
    // Never show tokens
    if (card.type === 'Token') return false;

    // Name search applied everywhere
    const matchesSearch = card.name.toLowerCase().includes(search.toLowerCase());

    // If no starting character yet, only show character cards so user picks one first
    if (!startingCharacter) return card.type === 'Character' && matchesSearch;

    // Type filter (only applies to non-character cards)
    if (filterTypes.length > 0 && !filterTypes.includes(card.type)) return false;



    // Difficulty filter
    const diffMin = filterDiffMin !== '' ? parseInt(filterDiffMin) : null;
    const diffMax = filterDiffMax !== '' ? parseInt(filterDiffMax) : null;
    if (diffMin !== null && card.difficulty < diffMin) return false;
    if (diffMax !== null && card.difficulty > diffMax) return false;

    // If no main symbol is set, show non-character cards that share any symbol with the character
    if (!mainSymbol) {
      if (card.type === 'Character') return false;
      if (!card.symbols || !(startingCharacter.symbols && startingCharacter.symbols.length)) return false;
      const sharesSymbol = card.symbols.some(sym => (startingCharacter.symbols || []).includes(sym));
      return sharesSymbol && matchesSearch;
    }

    // Only show legal non-character cards after character + main symbol are set
    return card.type !== 'Character' &&
      matchesSearch &&
      isCardLegal(card, mainSymbol, startingCharacter);
  });

  // For card hover preview
  const [hoveredCard, setHoveredCard] = useState<Card | null>(null);
  const [hoverPos, setHoverPos] = useState<{x: number, y: number} | null>(null);

  return (
    <div className="deckbuilder-root">
      <div className="deckbuilder-main">

        {/* LEFT: Card Search Sidebar */}
        <aside className="deckbuilder-sidebar">
          <div className="deckbuilder-section-title">Card Search</div>
          <input
            className="deckbuilder-search"
            placeholder="Search cards..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {startingCharacter && (
            <div className="db-filters">
              <div className="db-filter-label">Type</div>
              <div className="db-filter-types">
                {NON_CHAR_TYPES.map(t => (
                  <button
                    key={t}
                    className={`db-filter-type-btn${filterTypes.includes(t) ? ' active' : ''}`}
                    onClick={() => setFilterTypes(prev =>
                      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
                    )}
                  >{t}</button>
                ))}
              </div>

              <div className="db-filter-label" style={{ marginTop: 8 }}>Difficulty</div>
              <div className="db-filter-diff">
                <input
                  className="db-filter-diff-input"
                  type="number"
                  min={0}
                  placeholder="Min"
                  value={filterDiffMin}
                  onChange={e => setFilterDiffMin(e.target.value)}
                />
                <span className="db-filter-diff-sep">–</span>
                <input
                  className="db-filter-diff-input"
                  type="number"
                  min={0}
                  placeholder="Max"
                  value={filterDiffMax}
                  onChange={e => setFilterDiffMax(e.target.value)}
                />
                {(filterDiffMin || filterDiffMax || filterTypes.length > 0) && (
                  <button
                    className="db-filter-clear"
                    onClick={() => { setFilterDiffMin(''); setFilterDiffMax(''); setFilterTypes([]); }}
                  >✕</button>
                )}
              </div>
            </div>
          )}
          <div className="db-sidebar-cardgrid">
            {filtered.map(card => (
              <div
                key={card.id}
                className="deckbuilder-cardsearch-imgwrap"
                onMouseEnter={e => {
                  const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                  setHoveredCard(card);
                  setHoverPos({ x: rect.right + 12, y: rect.top });
                }}
                onMouseLeave={() => {
                  setHoveredCard(null);
                  setHoverPos(null);
                }}
              >
                <CardCard
                  card={card}
                  hideDetails={true}
                  showAddButton={true}
                  onAdd={addCard}
                  addButtonTitle="Add to Deck"
                  style={{ width: 82 }}
                />
              </div>
            ))}
            {hoveredCard && hoverPos && (
              <div
                style={{
                  position: 'fixed',
                  left: hoverPos.x,
                  top: hoverPos.y,
                  zIndex: 1000,
                  pointerEvents: 'none',
                }}
              >
                <CardCard card={hoveredCard} hideImage={true} />
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT: Deck Panel */}
        <section className="deckbuilder-cardlist">

          {/* Top bar */}
          <div className="deckbuilder-deck-topbar">
            <input
              className="db-deck-name-input"
              placeholder="Untitled Deck"
              value={deckName}
              onChange={e => setDeckName(e.target.value)}
            />
            <span className={`db-stat-pill ${warnings.length === 0 ? 'valid' : 'invalid'}`}>
              {deckCards.reduce((sum, c) => sum + c.quantity, 0)} / 60+ cards
            </span>
            {mainSymbol && (
              <span className="db-stat-pill symbol">
                <SymbolIcon symbol={mainSymbol} size={20} style={{marginRight: 4, verticalAlign: 'middle'}} />
                {mainSymbol}
              </span>
            )}
          </div>

          {/* Scrollable body */}
          <div className="deckbuilder-deck-body">

            {/* Warnings */}
            {warnings.length > 0 && (
              <div className="db-warnings">
                {warnings.map((w, i) => (
                  <div key={i} className="db-warning-item">{w}</div>
                ))}
              </div>
            )}

            {/* Starting Character */}
            <div className="deckbuilder-section-title">Starting Character</div>
            {startingCharacter ? (
              <div className="db-character-panel">
                <div
                  style={{ position: 'relative', flexShrink: 0 }}
                  onMouseEnter={() => setHoveredCard(startingCharacter)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <CardCard
                    card={startingCharacter}
                    hideDetails={true}
                    showRemoveButton={true}
                    onRemove={() => setStartingCharacter(null)}
                    removeButtonTitle="Remove starting character"
                    style={{ width: 72 }}
                  />
                  {hoveredCard === startingCharacter && (
                    <div style={{
                      position: 'absolute',
                      left: '100%',
                      top: 0,
                      zIndex: 1000,
                      pointerEvents: 'none',
                      marginLeft: 10,
                    }}>
                      <CardCard card={startingCharacter} hideImage={true} />
                    </div>
                  )}
                </div>
                <div className="db-character-info">
                  <div className="db-character-name">{startingCharacter.name}</div>
                  <div className="db-character-sub">{startingCharacter.type}</div>
                  <div className="db-character-chips">
                    {mainSymbol && (
                      <span className="db-chip symbol">
                        Main Symbol: <SymbolIcon symbol={mainSymbol} size={18} style={{marginLeft: 2, marginRight: 2, verticalAlign: 'middle'}} />
                      </span>
                    )}
                    {startingCharacter.health != null && <span className="db-chip neutral">❤ {startingCharacter.health} HP</span>}
                    {startingCharacter.handsize != null && <span className="db-chip neutral">✋ {startingCharacter.handsize} Hand</span>}
                  </div>
                </div>
              </div>
            ) : (
              <p className="db-empty-character">
                Search for a Character card on the left and click + to set your starting character.
              </p>
            )}

            {/* Deck cards by type as columns */}
            {deckCards.length > 0 && (() => {
              const grouped: { [type: string]: typeof deckCards } = {};
              deckCards.forEach(card => {
                const t = card.type || 'Other';
                if (!grouped[t]) grouped[t] = [];
                grouped[t].push(card);
              });
              return (
                <div style={{ display: 'flex', flexDirection: 'row', gap: 0, alignItems: 'flex-start', width: '100%' }}>
                  {Object.entries(grouped).map(([type, cards]) => (
                    <div key={type} className="db-type-group" style={{ flex: 1, minWidth: 180 }}>
                      <div className="db-type-header">
                        {type}
                        <span className="db-type-count">{cards.reduce((s, c) => s + c.quantity, 0)}</span>
                      </div>
                      <div className="db-cards-grid">
                        {cards.map(card => (
                          <div
                            key={card.id}
                            className="db-card-wrap"
                            style={{ position: 'relative' }}
                            onMouseEnter={() => setHoveredCard(card)}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            <CardCard
                              card={card}
                              hideDetails={true}
                              style={{ width: 88 }}
                              showRemoveButton={true}
                              onRemove={() => removeCard(card.id)}
                              removeButtonTitle="Remove card"
                              showAddButton={hoveredCard === card && (!startingCharacter || card.id !== startingCharacter.id)}
                              onAdd={() => {
                                addCard(card);
                                setHoveredCard(card); // keep hovered state after add
                              }}
                              addButtonTitle="Add another copy"
                            />
                            <span className="db-qty-badge">{card.quantity}x</span>
                            {hoveredCard === card && (
                              <div style={{
                                position: 'absolute',
                                left: '100%',
                                top: 0,
                                zIndex: 1000,
                                pointerEvents: 'none',
                                marginLeft: 10,
                              }}>
                                <CardCard card={card} hideImage={true} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

          </div>
        </section>
      </div>
    </div>
  );
};

export default DeckBuilder;
