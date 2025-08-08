import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/index';

const SupplierDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/api/suppliers/${id}`)
      .then(res => {
        setSupplier(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load supplier details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ padding: 30 }}>Loading supplier details...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;
  if (!supplier) return <div style={{ padding: 30 }}>Supplier not found.</div>;

  return (
    <div style={{ padding: 30 }}>
      <button onClick={() => navigate('/suppliers')} style={{ marginBottom: 15 }}>
        &lt; Back to Suppliers
      </button>
      <button onClick={() => navigate(`/suppliers/${id}/edit`)} style={{ marginLeft: 10, marginBottom: 15 }}>
        Edit Supplier
      </button>
      <h1>{supplier.name}</h1>
      
      <p><strong>Contact Info:</strong> {supplier.contact_info || 'N/A'}</p>
      <p><strong>Email:</strong> {supplier.email || 'N/A'}</p>
      <p><strong>Phone:</strong> {supplier.phone || 'N/A'}</p>
      <p><strong>Address:</strong> {supplier.address || 'N/A'}</p>
    </div>
  );
};

export default SupplierDetail;
