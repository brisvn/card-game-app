import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const location = useLocation();
  return (
    <header className="uvs-header">
      <div className="uvs-header-content">
        <div className="uvs-logo">
          <Link to="/" className="uvs-logo-main">UVSBuilder</Link>
        </div>
        <nav className="uvs-nav">
          <Link to="/database" className={location.pathname === '/database' ? 'active' : ''}>Card Search</Link>
       </nav>
        <div className="uvs-header-right">
          <span className="uvs-lang">FR</span>
          <div className="uvs-user">
            <img src="https://www.gravatar.com/avatar/?d=mp" alt="user avatar" className="uvs-user-avatar" />
            <span className="uvs-username">brisvn</span>
            <span className="uvs-user-dropdown">▾</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
