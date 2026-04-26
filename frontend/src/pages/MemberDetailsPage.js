import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MemberDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/members/${id}`);
        setMember(res.data);
      } catch (error) {
        console.error("Error fetching member details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return <p style={{textAlign: 'center'}}>Loading data...</p>;
  if (!member) return <p style={{textAlign: 'center', color: 'var(--danger)'}}>Member not found.</p>;

  // Parse hobbies assuming comma separated
  const hobbiesArr = member.hobbies ? member.hobbies.split(',').map(h => h.trim()).filter(h => h) : [];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', background: 'var(--bg-card)', padding: '3rem', borderRadius: '8px', border: '1px solid var(--border)'}}>
      <button 
        onClick={() => navigate('/view')} 
        style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontSize: '1rem' }}
      >
        <span>&larr;</span> Back to Members
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '3rem' }}>
        <img 
          src={member.image ? `http://localhost:5000/uploads/${member.image}` : 'https://via.placeholder.com/200/161B22/00D4FF?text=No+Image'} 
          alt={member.name}
          style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--accent)', marginBottom: '1.5rem', boxShadow: '0 0 15px rgba(0, 212, 255, 0.3)' }}
        />
        <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>{member.name}</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>{member.degree} - {member.year}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Roll Number</h4>
          <p>{member.rollNumber}</p>
        </div>
        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Email</h4>
          <p>{member.email}</p>
        </div>
        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>About Project</h4>
          <p>{member.aboutProject}</p>
        </div>
        
        {(member.certificate || member.internship) && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {member.certificate && (
              <div>
                <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Certificate</h4>
                <p>{member.certificate}</p>
              </div>
            )}
            {member.internship && (
              <div>
                <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Internship</h4>
                <p>{member.internship}</p>
              </div>
            )}
          </div>
        )}

        {member.aboutYourAim && (
          <div>
            <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>About Your Aim</h4>
            <p>{member.aboutYourAim}</p>
          </div>
        )}

        {hobbiesArr.length > 0 && (
          <div>
            <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Hobbies</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {hobbiesArr.map((hobby, idx) => (
                <span key={idx} className="tag">{hobby}</span>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default MemberDetailsPage;
