import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/index';

const ShipmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shipment, setShipment] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Try to fetch shipment and its items
    // If your backend is RESTful and supports /api/shipments/:id, use it.
    api.get('/api/shipments')
      .then(res => {
        const found = res.data.find(s => String(s.id) === String(id));
        setShipment(found || null);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not fetch shipment.');
        setLoading(false);
      });

    // Fetch shipment items by shipment_id (if you have such endpoint)
    api.get(`/api/shipment-items/${id}`)
      .then(res => setItems(res.data))
      .catch(() => { /* fallback to nothing if 404 */ });
  }, [id]);

  if (loading) return <div style={{ padding: 30 }}>Loading...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;
  if (!shipment) return <div style={{ padding: 30 }}>Shipment not found.</div>;

  return (
    <div style={{ padding: 30 }}>
      <button onClick={() => navigate('/shipments')} style={{ marginBottom: 18 }}>&lt; Back to Shipments</button>
      <h2>Shipment #{shipment.id}</h2>
      <p><strong>Supplier:</strong> {shipment.supplier_name || shipment.supplier_id}</p>
      <p><strong>Shipment Date:</strong> {shipment.shipment_date ? new Date(shipment.shipment_date).toLocaleDateString() : ''}</p>
      <p><strong>Received By:</strong> {shipment.received_by}</p>
      <p><strong>Created At:</strong> {shipment.created_at ? new Date(shipment.created_at).toLocaleString() : ''}</p>

      <h3>Shipment Items</h3>
      {items && items.length ? (
        <table border="1" cellPadding={8} style={{ width: '100%' }}>
          <thead><tr><th>Product</th><th>Quantity</th></tr></thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}><td>{item.product_name || item.product_id}</td><td>{item.quantity}</td></tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No items recorded for this shipment.</p>
      )}
    </div>
  );
};

export default ShipmentDetail;
