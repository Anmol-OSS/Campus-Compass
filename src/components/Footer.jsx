const Footer = () => {
  return (
    <footer style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--border-color)', padding: '40px 0', marginTop: '40px' }}>
      <div className="container" style={{ textAlign: 'center', color: 'var(--text-light)' }}>
        <p>&copy; {new Date().getFullYear()} College Admission Platform Clone. All rights reserved.</p>
        <p style={{ marginTop: '10px', fontSize: '0.875rem' }}>Helping students find their dream engineering college in India.</p>
      </div>
    </footer>
  );
};

export default Footer;
