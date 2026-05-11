import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, X, HelpCircle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${isScrolled ? 'glass' : ''}`} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, transition: 'all 0.3s ease', padding: isScrolled ? '0.75rem 0' : '1.25rem 0' }}>
      <div className="container nav-container" style={{ maxWidth: '1200px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <a href="/" className="nav-logo" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e3a8a' }}>
            <span>Gig</span>
            <span style={{ color: '#2563eb' }}>Connect</span>
          </a>
          
          <div className="nav-links" style={{ gap: '2rem' }}>
            <a href="/" style={{ color: '#2563eb', fontWeight: 600 }}>Home</a>
            <a href="/jobs" style={{ color: '#64748b' }}>Job Board</a>
            <a href="/partners" style={{ color: '#64748b' }}>University Partners</a>
          </div>
        </div>

        <div className="nav-actions">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search gigs..." 
              className="search-input"
              style={{ background: '#f1f5f9', width: '200px' }}
            />
            <Search className="search-icon" style={{ cursor: 'pointer' }} />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button className="nav-btn-icon" style={{ color: '#64748b', cursor: 'pointer', background: 'none', border: 'none' }} title="Notifications">
              <Bell style={{ width: '1.25rem', height: '1.25rem' }} />
              <span className="notification-dot" style={{ background: '#ef4444' }}></span>
            </button>
            <button className="nav-btn-icon" style={{ color: '#64748b', cursor: 'pointer', background: 'none', border: 'none' }} title="Help Center">
              <HelpCircle style={{ width: '1.25rem', height: '1.25rem' }} />
            </button>
            <a href="/auth" style={{ textDecoration: 'none' }} title="My Account">
              <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', transition: 'transform 0.2s' }} className="profile-icon">
                <User style={{ width: '1.5rem', height: '1.5rem' }} />
              </div>
            </a>
          </div>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu glass animate-fade-in">
          <a href="/" style={{ fontSize: '1.125rem', fontWeight: 500 }}>Home</a>
          <a href="/jobs" style={{ fontSize: '1.125rem', fontWeight: 500 }}>Job Board</a>
          <a href="/partners" style={{ fontSize: '1.125rem', fontWeight: 500 }}>Partners</a>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />
          <a href="/auth" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>Login</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
