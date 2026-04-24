import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { colleges } from '../data/mockData';
import CollegeCard from '../components/CollegeCard';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/colleges?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredColleges = colleges.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>College Admission Platform | Find Top Engineering Colleges in India</title>
        <meta name="description" content="Explore the best engineering colleges in India. Compare courses, cutoffs, placements, and admission processes." />
      </Helmet>
      
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 100%)', 
        color: 'white', 
        padding: '80px 0', 
        textAlign: 'center' 
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1.2 }}>Find Your Dream Engineering College</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '40px', maxWidth: '800px', margin: '0 auto 40px' }}>
            Discover top institutions, explore courses, compare cutoffs, and make informed decisions about your future.
          </p>
          
          <form onSubmit={handleSearch} style={{ 
            display: 'flex', 
            maxWidth: '600px', 
            margin: '0 auto', 
            background: 'white', 
            borderRadius: '8px', 
            padding: '8px', 
            boxShadow: 'var(--shadow-lg)' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 15px', color: 'var(--text-light)' }}>
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for colleges (e.g. IIT, NIT, BITS)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                flex: 1, 
                border: 'none', 
                outline: 'none', 
                fontSize: '1rem', 
                padding: '10px 0', 
                color: 'var(--text-dark)' 
              }} 
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 24px' }}>Search</button>
          </form>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="container" style={{ padding: '60px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', color: 'var(--text-dark)', marginBottom: '8px' }}>Top Featured Colleges</h2>
            <p style={{ color: 'var(--text-light)' }}>Explore highly-rated engineering institutions across India.</p>
          </div>
          <button onClick={() => navigate('/colleges')} className="btn btn-outline">View All Colleges</button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {featuredColleges.map(college => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
