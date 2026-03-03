import React from 'react';

export interface SymbolIconProps {
  symbol: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

const symbolMap: Record<string, string> = {
  air: '/symbols/air.svg',
  all: '/symbols/all.svg',
  chaos: '/symbols/chaos.svg',
  death: '/symbols/death.svg',
  earth: '/symbols/earth.svg',
  evil: '/symbols/evil.svg',
  fire: '/symbols/fire.svg',
  good: '/symbols/good.svg',
  infinity: '/symbols/infinity.svg',
  life: '/symbols/life.svg',
  order: '/symbols/order.svg',
  void: '/symbols/void.svg',
  water: '/symbols/water.svg',
};

function normalizeSymbol(symbol: string) {
  return symbol.replace(/^at_/, '').toLowerCase();
}

const SymbolIcon: React.FC<SymbolIconProps> = ({ symbol, size = 24, style, className }) => {
  const key = normalizeSymbol(symbol);
  const src = symbolMap[key];
  if (!src) return <span className={className} style={{...style, fontSize: size}}>{symbol}</span>;
  return (
    <img
      src={src}
      alt={symbol}
      width={size}
      height={size}
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
    />
  );
};

export default SymbolIcon;
