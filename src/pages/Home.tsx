import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (

        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h2>Build. Share. Dominate.</h2>
                    <p>The ultimate deck building platform for UniVersus card game players</p>
                    <div className="hero-buttons">
                        <Link to="/builder" className="btn btn-primary">
                            Create New Deck
                        </Link>
                        <Link to="/database" className="btn btn-secondary">
                            Browse Cards
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h3>Why UVSBuild?</h3>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🎴</div>
                        <h4>Complete Card Database</h4>
                        <p>Access the entire UniVersus card catalog with detailed information and statistics.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚙️</div>
                        <h4>Advanced Deck Building</h4>
                        <p>Build your decks with intuitive tools and real-time validation.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h4>Deck Analytics</h4>
                        <p>Analyze your deck's performance with detailed statistics and breakdowns.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔄</div>
                        <h4>Share & Collaborate</h4>
                        <p>Share your decks with the community and get feedback from other players.</p>
                    </div>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="stats">
                <div className="stat-item">
                    <h4>500+</h4>
                    <p>Cards in Database</p>
                </div>
                <div className="stat-item">
                    <h4>Forever</h4>
                    <p>Free to Use</p>
                </div>
                <div className="stat-item">
                    <h4>100%</h4>
                    <p>Community Driven</p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <h3>Ready to Build Your Winning Deck?</h3>
                <p>Start building with our intuitive deck builder and browse our complete card database.</p>
                <Link to="/builder" className="btn btn-large">
                    Get Started Now
                </Link>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p>&copy; 2026 UVSBuild. A UniVersus Deck Building Platform.</p>
                <p>Not affiliated with official UniVersus.</p>
            </footer>
        </div>
    );
};

export default Home;