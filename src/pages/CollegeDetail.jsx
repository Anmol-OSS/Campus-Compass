import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Building, Star, IndianRupee, ArrowLeft, BookOpen, TrendingUp, Briefcase } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { colleges } from '../data/mockData';

const CollegeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const college = colleges.find(c => c.id === parseInt(id));

  if (!college) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>College Not Found</h2>
        <Link to="/colleges" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Colleges</Link>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Building size={16} /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen size={16} /> },
    { id: 'cutoffs', label: 'Cutoffs', icon: <TrendingUp size={16} /> },
    { id: 'placements', label: 'Placements', icon: <Briefcase size={16} /> },
  ];

  return (
    <>
      <Helmet>
        <title>{college.name} - Admission, Cutoffs, Courses | CampusCompass</title>
        <meta name="description" content={`Get detailed information about ${college.name}. Check courses, admission process, placement records, and cutoff trends.`} />
      </Helmet>

      {/* Header Section */}
      <div style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--border-color)', padding: '40px 0' }}>
        <div className="container">
          <button 
            onClick={() => navigate(-1)} 
            style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '20px', fontSize: '0.875rem' }}
          >
            <ArrowLeft size={16} /> Back
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-dark)' }}>{college.name}</h1>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap', color: 'var(--text-light)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={16} /> {college.location}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Building size={16} /> {college.type}</span>
                <span>Established: {college.established}</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ textAlign: 'center', background: 'var(--bg-color)', padding: '15px', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginBottom: '5px' }}>Rating</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#eab308', display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'center' }}>
                  <Star fill="currentColor" size={20} /> {college.rating}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="container" style={{ padding: '40px 20px', display: 'flex', gap: '40px', flexDirection: 'column' }}>
        
        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid var(--border-color)', overflowX: 'auto', paddingBottom: '1px' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '12px 20px',
                fontSize: '1rem',
                fontWeight: activeTab === tab.id ? 600 : 500,
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-light)',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
                transition: 'var(--transition)'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--border-radius)', padding: '30px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
          
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>About {college.shortName}</h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-dark)', lineHeight: 1.8 }}>{college.description}</p>
            </div>
          )}

          {activeTab === 'courses' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Courses Offered</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
                {college.courses.map((course, index) => (
                  <div key={index} style={{ padding: '15px', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ margin: 0, color: 'var(--text-dark)' }}>{course} Engineering</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '5px' }}>B.Tech / B.E.</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cutoffs' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Closing Rank Trends (JEE Main)</h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '30px' }}>Historical cutoff trends for Computer Science branch (General Category).</p>
              <div style={{ height: '400px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={college.cutoffs} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis reversed={true} label={{ value: 'Rank', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="rank" stroke="var(--primary)" strokeWidth={3} activeDot={{ r: 8 }} name="Closing Rank" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'placements' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Placement Statistics</h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ background: 'var(--bg-color)', padding: '10px 20px', borderRadius: '8px' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>Average Package</p>
                    <p style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-dark)' }}>{college.averagePackage}</p>
                  </div>
                  <div style={{ background: 'var(--bg-color)', padding: '10px 20px', borderRadius: '8px' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>Highest Package</p>
                    <p style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-dark)' }}>{college.highestPackage}</p>
                  </div>
                </div>
              </div>
              
              <div style={{ height: '400px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={college.placements} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis label={{ value: 'Placement %', angle: -90, position: 'insideLeft' }} domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="rate" fill="#10b981" name="Placement Percentage" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CollegeDetail;
