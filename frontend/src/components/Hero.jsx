import React from 'react';
import { ArrowRight, CheckCircle, Zap, Search, ChevronDown, LayoutGrid, Users } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" style={{ background: '#f8faff', padding: '120px 0 80px' }}>
      <div className="container hero-container" style={{ maxWidth: '1200px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', alignItems: 'center', gap: '40px' }}>
        
        {/* Left Content */}
        <div className="hero-left animate-fade-in">
          <div className="hero-badge" style={{ background: '#dcfce7', color: '#15803d', padding: '6px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <span style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }}></span>
            BRIDGING CAMPUS & CAREER
          </div>
          
          <h1 className="hero-title" style={{ fontSize: '3.5rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.1, marginBottom: '24px' }}>
            Empowering <span style={{ color: '#15803d' }}>University Talent</span> with Premium Gigs.
          </h1>
          
          <p className="hero-description" style={{ fontSize: '1rem', color: '#64748b', marginBottom: '40px', maxWidth: '520px', lineHeight: 1.6 }}>
            GigConnect connects top-tier students with businesses for high-impact tutoring, specialized technical tasks, and professional part-time roles.
          </p>

          <div className="hero-search-box glass" style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '8px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', marginBottom: '32px', maxWidth: '550px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 16px', borderRight: '1px solid #e2e8f0' }}>
              <Search size={20} color="#94a3b8" />
              <input type="text" placeholder="What are you" style={{ border: 'none', outline: 'none', padding: '12px', width: '100%', fontSize: '0.95rem' }} />
            </div>
            <div style={{ flex: 0.8, display: 'flex', alignItems: 'center', padding: '0 16px', cursor: 'pointer' }}>
              <LayoutGrid size={20} color="#94a3b8" />
              <span style={{ margin: '0 8px', fontSize: '0.95rem', color: '#1e293b', fontWeight: 500 }}>Tutoring</span>
              <ChevronDown size={18} color="#94a3b8" />
            </div>
            <button className="btn-primary" style={{ background: '#0f172a', padding: '12px 24px', borderRadius: '12px', fontWeight: 600 }}>Find Jobs</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="avatar-group" style={{ display: 'flex' }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid white', overflow: 'hidden', marginLeft: i > 1 ? '-10px' : '0' }}>
                  <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Student" style={{ width: '100%' }} />
                </div>
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>
              <strong style={{ color: '#1e293b' }}>5,000+</strong> active students currently working.
            </span>
          </div>
        </div>

        {/* Right Content - Cards Grid */}
        <div className="hero-right" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          {/* Card 1: Advanced Calculus */}
          <div className="glass" style={{ padding: '24px', borderRadius: '20px', background: 'white', gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ width: '40px', height: '40px', background: '#eff6ff', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={20} color="#3b82f6" />
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#15803d' }}>ACTIVE NOW</span>
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Advanced Calculus</h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Tutoring • $45/hr</p>
          </div>

          {/* Card 2: UI/UX Audit */}
          <div className="glass" style={{ padding: '24px', borderRadius: '20px', background: '#eff6ff' }}>
            <h3 style={{ fontSize: '0.9rem', marginBottom: '16px', color: '#1e3a8a' }}>UI/UX Audit</h3>
            <div style={{ height: '6px', background: '#dbeafe', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '75%', height: '100%', background: '#1e3a8a' }}></div>
            </div>
            <p style={{ fontSize: '0.75rem', marginTop: '8px', color: '#64748b' }}>Progress: 75% complete</p>
          </div>

          {/* Card 3: Identity Verified */}
          <div style={{ padding: '24px', borderRadius: '20px', background: '#dcfce7', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e' }}>
              <CheckCircle size={20} />
            </div>
            <span style={{ fontWeight: 600, color: '#15803d', fontSize: '0.9rem' }}>Identity Verified</span>
          </div>

          {/* Card 4: Instant Payouts */}
          <div style={{ padding: '24px', borderRadius: '20px', background: '#0f172a', color: 'white', display: 'flex', alignItems: 'center', gap: '12px', gridColumn: 'span 2' }}>
            <div style={{ padding: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}>
              <Zap size={20} color="#fbbf24" />
            </div>
            <span style={{ fontWeight: 600, fontSize: '1rem' }}>Instant Payouts</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
