import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    setLoading(true);
    api.get('/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch products');
        setLoading(false);
      });
  };

  // Delete product handler
  const handleDelete = async (productId, e) => {
    e.stopPropagation(); 
    const confirm = window.confirm('Are you sure you want to delete this product?');
    if (!confirm) return;

    try {
      await api.delete(`/api/products/${productId}`);
      alert('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('Failed to delete product');
    }
  };

  if (loading) return <div style={{ padding: 30 }}>Loading products...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Products</h1>
      <button
        onClick={() => navigate('/products/new')}
        style={{
          padding: '8px 16px', background: '#1976d2', color: 'white',
          border: 'none', borderRadius: 4, marginBottom: 15, cursor: 'pointer'
        }}
      >
        + Add New Product
      </button>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fafbfc' }} border="1" cellPadding={8}>
          <thead style={{ background: '#e3eaf5' }}>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr
                key={p.id}
                style={{ cursor: 'pointer', transition: 'background 0.2s' }}
                onClick={() => navigate(`/products/${p.id}`)}
                onMouseOver={e => (e.currentTarget.style.background = '#f1f7fd')}
                onMouseOut={e => (e.currentTarget.style.background = '')}
              >
                <td>{p.sku}</td>
                <td>{p.name}</td>
                <td>₹{Number(p.price).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                <td>{p.quantity}</td>
                <td>{p.supplier}</td>
                <td>
                  <button
                    onClick={(e) => handleDelete(p.id, e)}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      borderRadius: 3,
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductList;
