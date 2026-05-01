import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddCourse = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Programming');
  
  // New state for the image file
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState(null); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      // Create a local URL for the preview
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // We MUST use FormData to send files to the backend
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    formData.append('thumbnail', thumbnail); // Append the actual image file

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/courses', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert('Course created successfully!');
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course. Ensure the image is valid (JPEG/PNG) and under 5MB.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h2 style={{ color: '#0f172a', margin: 0 }}>Publish New Course</h2>
        <button onClick={() => navigate('/admin')} style={{ padding: '8px 16px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
          Cancel
        </button>
      </div>

      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '15px', borderRadius: '8px', marginBottom: '25px', fontWeight: '500' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* THE BIG IMAGE BOX */}
          <div style={{ marginBottom: '25px', border: '2px dashed #cbd5e1', borderRadius: '12px', padding: '20px', textAlign: 'center', cursor: 'pointer', position: 'relative' }} onMouseOver={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onMouseOut={(e) => e.currentTarget.style.borderColor = '#cbd5e1'}>
            <label style={{ display: 'block', cursor: 'pointer' }}>
               {preview ? (
                   <img src={preview} alt="Thumbnail preview" style={{ maxHeight: '150px', borderRadius: '8px' }} />
               ) : (
                   <div style={{ color: '#64748b' }}>
                       <div style={{ fontSize: '40px', marginBottom: '10px' }}>📸</div>
                       <p style={{ margin: 0, fontWeight: '600' }}>Click to Upload Course Thumbnail</p>
                       <p style={{ fontSize: '12px', color: '#94a3b8' }}>(JPEG, PNG, WEBP - Max 5MB)</p>
                   </div>
               )}
              <input type="file" onChange={handleFileChange} required accept="image/*" style={{ opacity: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer' }}/>
            </label>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#475569', fontWeight: '600' }}>Course Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g., Advanced React Patterns" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}/>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#475569', fontWeight: '600' }}>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', backgroundColor: '#f8fafc' }}>
                    <option>Programming</option>
                    <option>Data Science</option>
                    <option>Design</option>
                    <option>Business</option>
                </select>
              </div>
              <div style={{ width: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#475569', fontWeight: '600' }}>Price (₹)</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="e.g., 499 (0 for Free)" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
              </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#475569', fontWeight: '600' }}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows="5" placeholder="Summary of course content..." style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', resize: 'vertical' }} />
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '16px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }}>
            {loading ? 'Publishing Course...' : 'Publish Course'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;