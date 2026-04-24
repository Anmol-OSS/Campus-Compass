import { Link } from 'react-router-dom';
import { GraduationCap, Search } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{ background: 'var(--card-bg)', padding: '15px 0', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
          <GraduationCap size={28} />
          <span>CampusCompass</span>
        </Link>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: 500 }}>Home</Link>
          <Link to="/colleges" style={{ fontWeight: 500 }}>Colleges</Link>
          <Link to="/colleges" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
            <Search size={16} /> Find Colleges
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
