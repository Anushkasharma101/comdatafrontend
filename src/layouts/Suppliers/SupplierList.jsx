import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index';

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/suppliers')
      .then(res => {
        setSuppliers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch suppliers.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 30 }}>Loading suppliers...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Suppliers</h1>
      <button
        onClick={() => navigate('/suppliers/new')}
        style={{
          padding: '8px 16px',
          backgroundColor: '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          marginBottom: 15,
          cursor: 'pointer',
        }}
      >
        + Add New Supplier
      </button>

      {suppliers.length === 0 ? (
        <p>No suppliers found.</p>
      ) : (
        <table
          style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fafbfc' }}
          border="1"
          cellPadding="8"
        >
          <thead style={{ backgroundColor: '#e3eaf5' }}>
            <tr>
              <th>Name</th>
              <th>Contact Info</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map(supplier => (
              <tr
                key={supplier.id}
                style={{ cursor: 'pointer', transition: 'background 0.2s' }}
                onClick={() => navigate(`/suppliers/${supplier.id}`)}
                onMouseOver={e => (e.currentTarget.style.background = '#f1f7fd')}
                onMouseOut={e => (e.currentTarget.style.background = '')}
              >
                <td>{supplier.name}</td>
                <td>{supplier.contact_info || '-'}</td>
                <td>{supplier.email || '-'}</td>
                <td>{supplier.phone || '-'}</td>
                <td>{supplier.address || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SupplierList;
