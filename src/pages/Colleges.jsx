import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, Filter } from 'lucide-react';
import { colleges } from '../data/mockData';
import CollegeCard from '../components/CollegeCard';

const Colleges = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredColleges = useMemo(() => {
    return colleges.filter(college => {
      const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            college.shortName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || college.type.includes(typeFilter);
      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setSearchParams(e.target.value ? { search: e.target.value } : {});
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <Helmet>
        <title>Browse Engineering Colleges | College Admission Platform</title>
        <meta name="description" content="Search and filter through top engineering colleges in India based on type, location, and ratings." />
      </Helmet>

      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Engineering Colleges in India</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.125rem' }}>Find the perfect institution for your engineering journey.</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {/* Search Bar */}
        <div style={{ flex: '1 1 300px', display: 'flex', background: 'white', borderRadius: '8px', border: '1px solid var(--border-color)', padding: '5px 15px', alignItems: 'center' }}>
          <Search size={20} color="var(--text-light)" style={{ marginRight: '10px' }} />
          <input 
            type="text" 
            placeholder="Search colleges by name..." 
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ border: 'none', outline: 'none', width: '100%', padding: '10px 0', fontSize: '1rem' }}
          />
        </div>

        {/* Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '5px 15px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <Filter size={20} color="var(--text-light)" />
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            style={{ border: 'none', outline: 'none', fontSize: '1rem', padding: '10px 0', background: 'transparent', cursor: 'pointer' }}
          >
            <option value="All">All Types</option>
            <option value="Public">Public / Government</option>
            <option value="Private">Private</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '20px', color: 'var(--text-light)' }}>
        Showing {filteredColleges.length} result{filteredColleges.length !== 1 ? 's' : ''}
      </div>

      {filteredColleges.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {filteredColleges.map(college => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0', background: 'white', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'var(--text-dark)' }}>No colleges found</h3>
          <p style={{ color: 'var(--text-light)' }}>Try adjusting your search criteria or filters.</p>
          <button onClick={() => {setSearchTerm(''); setTypeFilter('All');}} className="btn btn-outline" style={{ marginTop: '20px' }}>Clear Filters</button>
        </div>
      )}
    </div>
  );
};

export default Colleges;
