import React from 'react';
import Navbar from '../components/Navbar';
import { School, Award, Globe, Users, CheckCircle } from 'lucide-react';

const PartnersPage = () => {
  const partners = [
    {
      name: "Uva Wellassa University",
      type: "Primary Institution",
      logo: "UWU",
      description: "Providing elite academic talent and research support for local and global industries.",
      stats: ["5000+ Students", "Verified Talent", "Official Partner"]
    },
    {
      name: "Cargills (Ceylon) PLC",
      type: "Corporate Partner",
      logo: "C",
      description: "Bridging the gap between agricultural technology and student innovation.",
      stats: ["Retail", "Agri-Tech", "Logistics"]
    },
    {
      name: "Dialog Axiata",
      type: "Tech Partner",
      logo: "D",
      description: "Empowering students through technical workshops and digital gig opportunities.",
      stats: ["ICT", "Mobile Tech", "Software"]
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <Navbar />
      
      {/* Header Section */}
      <div style={{ paddingTop: '8rem', paddingBottom: '4rem', background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)', color: 'white' }}>
        <div className="container" style={{ maxWidth: '1200px', textAlign: 'center' }}>
          <h1 className="animate-fade-in" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem' }}>University Partners</h1>
          <p className="animate-fade-in" style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '700px', margin: '0 auto' }}>
            Collaborating with leading institutions and industry giants to provide verified opportunities for our students.
          </p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1200px', marginTop: '-3rem', paddingBottom: '5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {partners.map((partner, index) => (
            <div key={index} className="glass animate-fade-in" style={{ padding: '2.5rem', borderRadius: '2rem', animationDelay: `${index * 0.1}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '1rem', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1.25rem' }}>
                  {partner.logo}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{partner.name}</h3>
                  <span style={{ fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 600 }}>{partner.type}</span>
                </div>
              </div>
              
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                {partner.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {partner.stats.map((stat, i) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '2rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
                    <CheckCircle size={14} />
                    {stat}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="glass" style={{ marginTop: '5rem', padding: '4rem', borderRadius: '3rem', textAlign: 'center', border: '2px dashed var(--border)' }}>
          <School size={48} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Want to become a partner?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Join our network to access a pool of talented, verified students from Uva Wellassa University for your projects and roles.
          </p>
          <button className="btn-primary" style={{ padding: '1rem 2.5rem' }}>Apply for Partnership</button>
        </div>
      </div>
    </div>
  );
};

export default PartnersPage;
