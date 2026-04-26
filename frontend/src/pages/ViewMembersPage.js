import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ViewMembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/members');
        setMembers(res.data);
      } catch (error) {
        console.error("Error fetching members:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--accent)' }}>MEET OUR AMAZING TEAM</h2>
      
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading members...</p>
      ) : members.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No team members found.</p>
      ) : (
        <div className="card-grid">
          {members.map(member => (
            <div key={member._id} className="card">
              <img 
                src={member.image ? `http://localhost:5000/uploads/${member.image}` : 'https://via.placeholder.com/150/161B22/00D4FF?text=No+Image'} 
                alt={`${member.name} profile`} 
                className="card-img"
              />
              <h3 style={{ color: 'var(--text-primary)' }}>{member.name}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 500 }}>
                Roll Number: {member.rollNumber}
              </p>
              <button className="btn btn-secondary" onClick={() => navigate(`/member/${member._id}`)}>
                VIEW DETAILS
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMembersPage;
