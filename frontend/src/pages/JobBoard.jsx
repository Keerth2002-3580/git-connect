import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Search, MapPin, DollarSign, Clock, Filter, SlidersHorizontal } from 'lucide-react';

const JobBoard = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockJobs = [
    {
      id: 1,
      title: "Python Lab Assistant",
      company: "CS Department, UWU",
      location: "On-site",
      budget: "1,500 LKR/hr",
      type: "Part-time",
      description: "Assist first-year CS students with debugging and fundamental logic during lab sessions.",
      category: "Academic",
      posted: "2 hours ago"
    },
    {
      id: 2,
      title: "UI/UX Audit",
      company: "TechNexus SL",
      location: "Remote",
      budget: "25,000 LKR",
      type: "Project-based",
      description: "Reviewing and providing feedback for a local startup's mobile application design.",
      category: "Design",
      posted: "5 hours ago"
    },
    {
      id: 3,
      title: "Data Entry Specialist",
      company: "Registrar Office",
      location: "On-site",
      budget: "800 LKR/hr",
      type: "Short-term",
      description: "Help organize student records for the upcoming graduation ceremony.",
      category: "Admin",
      posted: "1 day ago"
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <Navbar />
      
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
        <header style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Find Your Next <span className="gradient-text">Opportunity</span></h1>
          
          <div className="glass" style={{ padding: '1rem', borderRadius: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Job title, keywords, or company..." 
                style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border)', background: 'white' }}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="glass" style={{ padding: '0.875rem 1.5rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
              <SlidersHorizontal size={18} />
              Filters
            </button>
            <button className="btn-primary" style={{ padding: '0.875rem 2rem' }}>Search</button>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem' }}>
          {/* Sidebar Filters */}
          <aside className="hidden md:block">
            <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', position: 'sticky', top: '8rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Filter Jobs</h3>
              
              <FilterGroup title="Job Type">
                <Checkbox label="On-site" count={12} />
                <Checkbox label="Remote" count={8} />
                <Checkbox label="Hybrid" count={3} />
              </FilterGroup>

              <FilterGroup title="Category">
                <Checkbox label="Academic" count={5} />
                <Checkbox label="Technical" count={14} />
                <Checkbox label="Creative" count={7} />
                <Checkbox label="Admin" count={4} />
              </FilterGroup>
            </div>
          </aside>

          {/* Job List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {mockJobs.map(job => (
              <div key={job.id} className="glass card-hover" style={{ padding: '2rem', borderRadius: '1.5rem', transition: 'all 0.3s ease' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent)', background: 'rgba(59, 130, 246, 0.1)', padding: '0.25rem 0.75rem', borderRadius: '999px', marginBottom: '0.5rem', display: 'inline-block' }}>
                      {job.category}
                    </span>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{job.title}</h3>
                    <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <strong>{job.company}</strong> • {job.posted}
                    </p>
                  </div>
                  <button className="btn-secondary" style={{ alignSelf: 'flex-start' }}>Apply Now</button>
                </div>
                
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '600px' }}>
                  {job.description}
                </p>

                <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-main)', fontSize: '0.875rem', fontWeight: 500 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} color="var(--text-muted)" />
                    {job.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <DollarSign size={16} color="var(--text-muted)" />
                    {job.budget}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Clock size={16} color="var(--text-muted)" />
                    {job.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const FilterGroup = ({ title, children }) => (
  <div style={{ marginBottom: '2rem' }}>
    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1rem' }}>{title}</h4>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>{children}</div>
  </div>
);

const Checkbox = ({ label, count }) => (
  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <input type="checkbox" style={{ width: '1rem', height: '1rem', borderRadius: '4px' }} />
      <span>{label}</span>
    </div>
    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--background)', padding: '0.125rem 0.5rem', borderRadius: '4px' }}>{count}</span>
  </label>
);

export default JobBoard;
