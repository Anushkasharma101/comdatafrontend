import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/index';

const SupplierForm = ({ editMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    contact_info: '',
    email: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(editMode);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editMode && id) {
      api.get(`/api/suppliers/${id}`)
        .then(res => {
          setForm({
            name: res.data.name || '',
            contact_info: res.data.contact_info || '',
            email: res.data.email || '',
            phone: res.data.phone || '',
            address: res.data.address || '',
          });
          setLoading(false);
        })
        .catch(() => {
          setError('Failed to load supplier details.');
          setLoading(false);
        });
    }
  }, [editMode, id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(oldForm => ({ ...oldForm, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    // Add basic validation if needed
    if (!form.name.trim()) {
      setError('Name is required.');
      return;
    }

    try {
      if (editMode) {
        await api.put(`/api/suppliers/${id}`, form);
        alert('Supplier updated successfully!');
      } else {
        await api.post('/api/suppliers', form);
        alert('Supplier created successfully!');
      }
      navigate('/suppliers');
    } catch (err) {
      setError(err.response?.data?.error || 'Submission failed.');
    }
  };

  if (loading) return <div style={{ padding: 30 }}>Loading supplier data...</div>;

  return (
    <div style={{ padding: 30, maxWidth: 600 }}>
      <h1>{editMode ? 'Edit Supplier' : 'Add New Supplier'}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: 15 }}>
          <label>Name*</label><br/>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Contact Info</label><br/>
          <input
            type="text"
            name="contact_info"
            value={form.contact_info}
            onChange={handleChange}
            style={{ width: '100%', padding: 8 }}
            placeholder="e.g., contact person or details"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Email</label><br/>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={{ width: '100%', padding: 8 }}
            placeholder="supplier@example.com"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Phone</label><br/>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            style={{ width: '100%', padding: 8 }}
            placeholder="+1-234-567890"
          />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Address</label><br/>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, height: 80 }}
            placeholder="Supplier address"
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 16px',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            marginRight: 10,
          }}
        >
          {editMode ? 'Update Supplier' : 'Create Supplier'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/suppliers')}
          style={{
            padding: '10px 16px',
            backgroundColor: '#aaa',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default SupplierForm;
