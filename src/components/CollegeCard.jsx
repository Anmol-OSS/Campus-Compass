import { Link } from 'react-router-dom';
import { MapPin, IndianRupee, Star, Building } from 'lucide-react';

const CollegeCard = ({ college }) => {
  return (
    <div style={{
      background: 'var(--card-bg)',
      borderRadius: 'var(--border-radius)',
      padding: '20px',
      boxShadow: 'var(--shadow-sm)',
      transition: 'var(--transition)',
      border: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      height: '100%'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
    }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 600, margin: 0, lineHeight: 1.2 }}>{college.name}</h3>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
          <span style={{ background: 'var(--bg-color)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
            <Building size={12} /> {college.type}
          </span>
          <p style={{ color: 'var(--text-light)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '4px', margin: 0 }}>
            <MapPin size={14} /> {college.location}
          </p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', background: 'var(--bg-color)', padding: '12px', borderRadius: '8px' }}>
        <div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>Average Package</p>
          <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}><IndianRupee size={14} /> {college.averagePackage}</p>
        </div>
        <div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>Rating</p>
          <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', color: '#eab308' }}><Star size={14} fill="currentColor" /> {college.rating}/5.0</p>
        </div>
      </div>
      
      <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
        <Link to={`/colleges/${college.id}`} className="btn btn-outline" style={{ width: '100%', padding: '8px' }}>View Details</Link>
      </div>
    </div>
  );
};

export default CollegeCard;
