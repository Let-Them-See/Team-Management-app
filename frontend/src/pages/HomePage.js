import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const teamName = "TeamWorks";

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--accent)' }}>
        {teamName}
      </h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '3rem', fontWeight: 500, color: 'var(--text-primary)' }}>
        Welcome to the {teamName} Team Management
      </h2>
      
      <div style={{ display: 'flex', gap: '2rem' }}>
        <button className="btn" onClick={() => navigate('/add')}>
          Add Member
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/view')}>
          View Members
        </button>
      </div>

      <footer style={{ marginTop: 'auto', paddingTop: '2rem', color: 'var(--text-muted)' }}>
        &copy; {new Date().getFullYear()} {teamName}. All Rights Reserved.
      </footer>
    </div>
  );
};

export default HomePage;
