import React, { useEffect, useState } from 'react';
import api from '../../api/index';

const LowStockInventoryList = ({ threshold = 5 }) => {
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.get(`/api/inventory/low-stock?threshold=${threshold}`)
      .then(res => {
        setLowStockItems(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch low stock products.');
        setLoading(false);
      });
  }, [threshold]);

  if (loading) return <p style={{ padding: 30 }}>Loading low stock products...</p>;
  if (error) return <p style={{ padding: 30, color: 'red' }}>{error}</p>;
  if (lowStockItems.length === 0) return <p style={{ padding: 30 }}>No products with stock below {threshold}.</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Low Stock Products (Threshold: {threshold})</h1>
      <table
        border="1"
        cellPadding="8"
        style={{ width: '100%', borderCollapse: 'collapse', background: '#fafbfc' }}
      >
        <thead style={{ background: '#e3eaf5' }}>
          <tr>
            <th>Product Name</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {lowStockItems.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LowStockInventoryList;
