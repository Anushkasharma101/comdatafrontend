import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index';

const ShipmentForm = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    supplier_id: '',
    shipment_date: '',
    products: [{ product_id: '', quantity: '' }]
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/suppliers').then(res => setSuppliers(res.data));
    api.get('/api/products').then(res => setProducts(res.data));
  }, []);

  const handleChange = (e, idx = null) => {
    const { name, value } = e.target;
    if (['product_id', 'quantity'].includes(name) && idx !== null) {
      setForm(f => ({
        ...f,
        products: f.products.map((p, i) => i === idx ? { ...p, [name]: value } : p)
      }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const addProductRow = () => {
    setForm(f => ({
      ...f,
      products: [...f.products, { product_id: '', quantity: '' }]
    }));
  };

  const removeProductRow = (idx) => {
    setForm(f => ({
      ...f,
      products: f.products.length > 1 ? f.products.filter((p, i) => i !== idx) : f.products
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.supplier_id || !form.shipment_date || form.products.some(p => !p.product_id || !p.quantity)) {
      setError('Please fill all fields.');
      return;
    }
    try {
      await api.post('/api/shipments', {
        supplier_id: form.supplier_id,
        shipment_date: form.shipment_date,
        products: form.products.map(p => ({ product_id: p.product_id, quantity: Number(p.quantity) }))
      });
      alert('Shipment recorded!');
      navigate('/shipments');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to record shipment.');
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Record a Shipment</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
        <div style={{ marginBottom: 15 }}>
          <label>Supplier*</label><br />
          <select name="supplier_id" value={form.supplier_id} onChange={handleChange} required>
            <option value="">Select Supplier</option>
            {suppliers.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 15 }}>
          <label>Shipment Date*</label><br />
          <input
            type="date"
            name="shipment_date"
            value={form.shipment_date}
            onChange={handleChange}
            required
          />
        </div>
        <h4>Products</h4>
        {form.products.map((p, idx) => (
          <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 7 }}>
            <select
              name="product_id"
              value={p.product_id}
              onChange={e => handleChange(e, idx)}
              required
            >
              <option value="">Select Product</option>
              {products.map(pr => (
                <option key={pr.id} value={pr.id}>{pr.name}</option>
              ))}
            </select>
            <input
              name="quantity"
              type="number"
              min={1}
              value={p.quantity}
              onChange={e => handleChange(e, idx)}
              required
              placeholder="Quantity"
              style={{ width: 90 }}
            />
            <button type="button" onClick={() => removeProductRow(idx)} disabled={form.products.length === 1}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addProductRow} style={{ marginBottom: 18 }}>+ Add Product</button>
        <br />
        <button type="submit" style={{ padding: '7px 18px', background: '#1976d2', color: '#fff', border: 0, borderRadius: 4 }}>
          Record Shipment
        </button>
        <button type="button" style={{ marginLeft: 10 }} onClick={() => navigate('/shipments')}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default ShipmentForm;
