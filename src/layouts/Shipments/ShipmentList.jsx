import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index';

const ShipmentList = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/shipments')
      .then(res => {
        setShipments(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not fetch shipments.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 30 }}>Loading shipments...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Shipments</h1>
      <button
        onClick={() => navigate('/shipments/new')}
        style={{ marginBottom: 15, padding: '8px 16px', background: '#1976d2', color: '#fff', border: 0, borderRadius: 4 }}
      >
        + Add New Shipment
      </button>
      {shipments.length === 0 ? (
        <p>No shipments found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }} border="1" cellPadding={8}>
          <thead style={{ background: '#f0f4fa' }}>
            <tr>
              <th>ID</th>
              <th>Supplier</th>
              <th>Shipment Date</th>
              <th>Received By</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map(s => (
              <tr
                key={s.id}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/shipments/${s.id}`)}
                onMouseOver={e => (e.currentTarget.style.background='#e8f2fd')}
                onMouseOut={e => (e.currentTarget.style.background='')}
              >
                <td>{s.id}</td>
                <td>{s.supplier_name || s.supplier_id}</td>
                <td>{s.shipment_date ? new Date(s.shipment_date).toLocaleDateString() : ''}</td>
                <td>{s.received_by}</td>
                <td>{s.created_at ? new Date(s.created_at).toLocaleString() : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ShipmentList;
