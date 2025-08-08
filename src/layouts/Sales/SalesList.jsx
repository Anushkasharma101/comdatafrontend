import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/index';

const SalesList = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const res = await api.get('/api/sales');
        setSales(res.data);
      } catch (err) {
        setError('Could not fetch sales.');
        console.error('Error fetching sales:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, []);

  if (loading) return <div style={{ padding: 30 }}>Loading sales...</div>;
  if (error) return <div style={{ padding: 30, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 30 }}>
      <h1>Sales</h1>
      <button
        onClick={() => navigate('/sales/new')}
        style={{
          padding: '8px 16px',
          background: '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          marginBottom: 15,
          cursor: 'pointer',
        }}
      >
        + Record New Sale
      </button>

      {sales.length === 0 ? (
        <div>No sales recorded yet.</div>
      ) : (
        <table
          style={{ width: '100%', borderCollapse: 'collapse' }}
          border="1"
          cellPadding={8}
        >
          <thead style={{ background: '#f0f4fa' }}>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Sold By</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr
                key={sale.id}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/sales/${sale.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f4f8fd';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '';
                }}
              >
                <td>{sale.product}</td>
                <td>{sale.quantity}</td>
                <td>{sale.sold_by}</td>
                <td>{new Date(sale.sale_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SalesList;
