import React, { useEffect, useState } from 'react';
import api from '../../api/index';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/inventory')
      .then(res => {
        setInventory(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load inventory data');
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ padding: 30 }}>Loading inventory...</p>;
  if (error) return <p style={{ padding: 30, color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Inventory List</h1>
      {inventory.length === 0 ? (
        <p>No inventory items found.</p>
      ) : (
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
            {inventory.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Inventory;
