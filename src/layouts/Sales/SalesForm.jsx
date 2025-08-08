import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index'; // ensure axios instance with baseURL and auth

const SalesForm = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ product_id: '', quantity: '', sale_date: '' });
  const [error, setError] = useState('');
  const [stock, setStock] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch products for dropdown on component mount
  useEffect(() => {
    api.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(() => setError('Failed to load products'));
  }, []);

  // Fetch current stock of selected product whenever product_id changes
  useEffect(() => {
    if (!form.product_id) {
      setStock(0);
      return;
    }
    api.get('/api/inventory')
      .then(res => {
        // Find matching product in inventory by product_id
        const found = res.data.find(
          i => String(i.product_id) === String(form.product_id)
        );
        setStock(found ? found.quantity : 0);
      })
      .catch(() => setStock(0));
  }, [form.product_id]);

  // Handle input changes in form fields
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === 'product_id') setError(''); // clear previous error on product change
  }

  // Submit form handler to post sale
  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    
    if (!form.product_id || !form.quantity || !form.sale_date) {
      setError('All fields are required.');
      return;
    }

    if (Number(form.quantity) <= 0) {
      setError('Quantity must be greater than zero.');
      return;
    }

    if (Number(form.quantity) > stock) {
      setError('Quantity exceeds current stock available.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/sales', {
        product_id: form.product_id,
        quantity: Number(form.quantity),
        sale_date: form.sale_date,
      });
      alert('Sale recorded successfully!');
      navigate('/sales');  // Redirect to sales list or dashboard
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to record sale.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Record a Sale</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <div style={{ marginBottom: 13 }}>
          <label>Product*</label><br />
          <select name="product_id" value={form.product_id} onChange={handleChange} required disabled={loading}>
            <option value="">Select product</option>
            {products.map(p => (
              // Display product name only. Stock info is shown separately below
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          {form.product_id && (
            <span style={{ marginLeft: 12, color: '#1976d2' }}>
              Available stock: {stock}
            </span>
          )}
        </div>
        <div style={{ marginBottom: 13 }}>
          <label>Quantity*</label><br />
          <input
            type="number"
            name="quantity"
            min="1"
            max={stock || undefined}
            value={form.quantity}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div style={{ marginBottom: 13 }}>
          <label>Date*</label><br />
          <input
            type="date"
            name="sale_date"
            value={form.sale_date}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          style={{
            marginRight: 10,
            padding: '7px 16px',
            background: '#1976d2',
            color: '#fff',
            border: 0,
            borderRadius: 4,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
          disabled={loading}
        >
          {loading ? 'Recording...' : 'Record Sale'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/sales')}
          style={{ padding: '7px 16px', marginLeft: 2 }}
          disabled={loading}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default SalesForm;
