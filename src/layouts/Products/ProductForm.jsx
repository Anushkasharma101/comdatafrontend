import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/index';

const ProductForm = ({ editMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    sku: '', name: '', price: '', supplier_id: '',
    productDetails: { long_description: '', image_url: '', dimensions: '', other: {} }
  });
  const [loading, setLoading] = useState(editMode);

  useEffect(() => {
    api.get('/api/suppliers')
      .then(res => setSuppliers(res.data))
      .catch(console.error);

    if (editMode && id) {
      api.get(`/api/products/${id}`)
        .then(res => {
          const p = res.data;
          setForm({
            sku: p.sku || '',
            name: p.name || '',
            price: p.price || '',
            supplier_id: p.supplier_id || '',
            productDetails: {
              long_description: p.long_description || '',
              image_url: p.image_url || '',
              dimensions: p.dimensions || '',
              other: p.other ? (typeof p.other === 'string' ? JSON.parse(p.other) : p.other) : {},
            }
          });
          setLoading(false);
        })
        .catch(() => {
          alert('Failed to load product data');
          setLoading(false);
        });
    }
  }, [editMode, id]);

  function handleChange(e) {
    const { name, value } = e.target;
    if (['long_description', 'image_url', 'dimensions'].includes(name)) {
      setForm(old => ({
        ...old,
        productDetails: { ...old.productDetails, [name]: value }
      }));
    } else {
      setForm(old => ({ ...old, [name]: value }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      sku: form.sku,
      name: form.name,
      price: form.price,
      supplier_id: form.supplier_id,
      productDetails: {
        ...form.productDetails,
        other: Object.keys(form.productDetails.other).length
          ? JSON.stringify(form.productDetails.other)
          : null,
      }
    };

    try {
      if (editMode) {
        await api.put(`/api/products/${id}`, payload);
        alert('Product updated successfully.');
      } else {
        await api.post('/api/products', payload);
        alert('Product created successfully.');
      }
      navigate('/products');
    } catch (error) {
      console.error('Error submitting product:', error);
      alert('Failed to submit product.');
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>{editMode ? 'Edit' : 'Add'} Product</h1>
      <form onSubmit={handleSubmit}>
        {!editMode && (
          <div>
            <label>SKU*</label><br />
            <input
              type="text"
              name="sku"
              value={form.sku}
              onChange={handleChange}
              required
            />
          </div>
        )}
        <div>
          <label>Name*</label><br />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Price*</label><br />
          <input
            type="number"
            name="price"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Supplier*</label><br />
          <select
            name="supplier_id"
            value={form.supplier_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Supplier</option>
            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <h3>Product Details (optional)</h3>
        <div>
          <label>Long Description</label><br />
          <textarea
            name="long_description"
            value={form.productDetails.long_description}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Image URL</label><br />
          <input
            name="image_url"
            value={form.productDetails.image_url}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Dimensions</label><br />
          <input
            name="dimensions"
            value={form.productDetails.dimensions}
            onChange={handleChange}
          />
        </div>

        {/* Optional: JSON editor for 'other' */}
        {/* <div>
          <label>Other (JSON)</label><br />
          <textarea
            rows={5}
            value={JSON.stringify(form.productDetails.other, null, 2)}
            onChange={(e) => {
              try {
                const val = JSON.parse(e.target.value);
                setForm(old => ({
                  ...old,
                  productDetails: { ...old.productDetails, other: val }
                }));
              } catch {
                // invalid JSON, ignore or handle
              }
            }}
          />
        </div> */}

        <button type="submit" style={{ marginTop: 15 }}>
          {editMode ? 'Update' : 'Create'} Product
        </button>
        <button
          type="button"
          onClick={() => navigate('/products')}
          style={{ marginLeft: 10 }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
