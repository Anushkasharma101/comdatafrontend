import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/index';

const SalesDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sale, setSale] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/sales')
      .then(res => {
        const found = res.data.find(s => String(s.id) === String(id));
        setSale(found || null);
        setLoading(false);
      })
      .catch(err => {
        setError('Could not fetch sale.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ padding: 30 }}>Loading...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;
  if (!sale) return <div style={{ padding: 30 }}>Sale not found.</div>;

  return (
    <div style={{ padding: 30 }}>
      <button onClick={() => navigate('/sales')} style={{ marginBottom: 18 }}>&lt; Back to Sales</button>
      <h2>Sale Details</h2>
      <p><strong>Product:</strong> {sale.product || sale.product_id}</p>
      <p><strong>Quantity:</strong> {sale.quantity}</p>
      <p><strong>Sold By:</strong> {sale.sold_by}</p>
      <p><strong>Sale Date:</strong> {new Date(sale.sale_date).toLocaleString()}</p>
      {/* If you want, add more detail fields here */}
    </div>
  );
};

export default SalesDetail;
