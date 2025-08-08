import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/index';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.get(`/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch product details.',err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  let otherData = null;
  try {
    otherData = product.other ? (typeof product.other === 'string' ? JSON.parse(product.other) : product.other) : null;
  } catch {
    otherData = null;
  }

  return (
    <div style={{ padding: 30 }}>
      <button onClick={() => navigate('/products')}>Back</button>
      <h1>{product.name} ({product.sku})</h1>
      <p><b>Price:</b> ${Number(product.price).toFixed(2)}</p>
      <p><b>Supplier:</b> {product.name || product.supplier_id}</p>
      <p><b>Quantity in stock:</b> {product.quantity ?? 0}</p>

      <h3>Description</h3>
      <p>{product.long_description || 'No description available.'}</p>

      {product.image_url && (
        <img
          src={product.image_url}
          alt={product.name}
          style={{ maxWidth: 300, marginBottom: 15 }}
        />
      )}

      <p><b>Dimensions:</b> {product.dimensions || 'N/A'}</p>

      {otherData && (
        <>
          <h3>Additional Information</h3>
          <pre style={{ backgroundColor: '#eee', padding: 10, borderRadius: 5 }}>
            {JSON.stringify(otherData, null, 2)}
          </pre>
        </>
      )}

      <button
        onClick={() => navigate(`/products/${id}/edit`)}
        style={{ marginTop: 20 }}
      >
        Edit Product
      </button>
    </div>
  );
};

export default ProductDetail;
