import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { Briefcase, Users, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <Hero />
      
      {/* Featured Opportunities Section */}
      <section style={{ padding: '80px 0', background: 'white' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Featured Opportunities</h2>
              <p style={{ color: '#64748b', fontSize: '1rem' }}>Hand-picked roles for verified academic talent.</p>
            </div>
            <a href="/jobs" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b', fontWeight: 600, fontSize: '0.95rem' }}>
              View all listings <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <OpportunityCard 
              type="Student Role"
              title="Python Lab Assistant"
              description="Assist first-year CS students with debugging and fundamental logic during..."
              tags={['REMOTE', '10 HRS/WEEK', '$20/HR']}
              color="#3b82f6"
            />
            <OpportunityCard 
              type="Tutoring"
              title="Business Writing Pro"
              description="Reviewing and editing corporate proposals for a local startup. Academic precision..."
              tags={['HYBRID', 'FIXED PRICE', '$450']}
              color="#22c55e"
            />
            <OpportunityCard 
              type="Technical Task"
              title="Data Entry Specialist"
              description="Structured data organization for university research department. High attention to det..."
              tags={['ON-SITE', 'PART-TIME', '$15/HR']}
              color="#a855f7"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', background: 'var(--primary)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>GigConnect</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '300px' }}>
                The official student job marketplace for Uva Wellassa University.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '4rem' }}>
              <div>
                <h4 style={{ color: 'white', marginBottom: '1rem' }}>Platform</h4>
                <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.6)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li>Browse Jobs</li>
                  <li>Post a Gig</li>
                  <li>How it Works</li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '1rem' }}>Support</h4>
                <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.6)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li>Help Center</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
            </div>
          </div>
          <hr style={{ margin: '3rem 0', border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)' }} />
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem' }}>
            &copy; {new Date().getFullYear()} GigConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

const OpportunityCard = ({ type, title, description, tags, color }) => (
  <div className="glass card-hover" style={{ padding: '32px', borderRadius: '20px', background: 'white', borderLeft: `6px solid ${color}`, display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Briefcase size={16} color={color} />
      </div>
      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: color }}>{type.toUpperCase()}</span>
    </div>
    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{title}</h3>
    <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>{description}</p>
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
      {tags.map(tag => (
        <span key={tag} style={{ fontSize: '0.65rem', fontWeight: 700, padding: '4px 8px', background: '#f1f5f9', borderRadius: '4px', color: '#64748b' }}>
          {tag}
        </span>
      ))}
    </div>
    <button className="btn-primary" style={{ background: '#0f172a', width: '100%', marginTop: '8px' }}>Apply Now</button>
  </div>
);

export default LandingPage;
