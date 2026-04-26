import React, { useState } from 'react';
import axios from 'axios';

const AddMemberPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    year: '',
    degree: '',
    email: '',
    aboutProject: '',
    hobbies: '',
    certificate: '',
    internship: '',
    aboutYourAim: ''
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // clear error for the field
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.rollNumber.trim()) newErrors.rollNumber = 'Roll Number is required';
    if (!formData.year.trim()) newErrors.year = 'Year is required';
    if (!formData.degree.trim()) newErrors.degree = 'Degree is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.aboutProject.trim()) newErrors.aboutProject = 'About Project is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    if (image) {
      data.append('image', image);
    }

    try {
      const res = await axios.post('http://localhost:5000/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setStatus({ type: 'success', message: 'Member added successfully!' });
        setFormData({
          name: '', rollNumber: '', year: '', degree: '', email: '',
          aboutProject: '', hobbies: '', certificate: '', internship: '', aboutYourAim: ''
        });
        setImage(null);
        e.target.reset();
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to add member. Please try again.' });
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: 'var(--accent)', textAlign: 'center', marginBottom: '2rem' }}>Add Team Member</h2>
      
      {status.message && (
        <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-danger'}`}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)'}}>
        
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Roll Number *</label>
            <input type="text" name="rollNumber" className="form-control" value={formData.rollNumber} onChange={handleChange} />
            {errors.rollNumber && <div className="error-text">{errors.rollNumber}</div>}
          </div>
          <div className="form-group">
            <label>Year *</label>
            <input type="text" name="year" placeholder="e.g. 2024" className="form-control" value={formData.year} onChange={handleChange} />
            {errors.year && <div className="error-text">{errors.year}</div>}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Degree *</label>
            <input type="text" name="degree" placeholder="e.g. B.tech" className="form-control" value={formData.degree} onChange={handleChange} />
            {errors.degree && <div className="error-text">{errors.degree}</div>}
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>
        </div>

        <div className="form-group">
          <label>About Project *</label>
          <textarea name="aboutProject" className="form-control" value={formData.aboutProject} onChange={handleChange}></textarea>
          {errors.aboutProject && <div className="error-text">{errors.aboutProject}</div>}
        </div>

        <div className="form-group">
          <label>Hobbies</label>
          <input type="text" name="hobbies" placeholder="comma separated" className="form-control" value={formData.hobbies} onChange={handleChange} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Certificate</label>
            <input type="text" name="certificate" className="form-control" value={formData.certificate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Internship</label>
            <input type="text" name="internship" className="form-control" value={formData.internship} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>About Your Aim</label>
          <textarea name="aboutYourAim" className="form-control" value={formData.aboutYourAim} onChange={handleChange}></textarea>
        </div>

        <div className="form-group">
          <label>Profile Photo</label>
          <input type="file" name="image" accept="image/*" className="form-control" onChange={handleFileChange} />
        </div>

        <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Submit Member</button>
      </form>
    </div>
  );
};

export default AddMemberPage;
