import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function BuyerFeed() {
  const [products, setProducts] = useState([]);
  const [area, setArea] = useState('');
  const [category, setCategory] = useState('All');
  const [quantities, setQuantities] = useState({});
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchDeals = async () => {
    try {
      const params = {};
      if (area) params.area = area;
      if (category && category !== 'All') params.category = category;
      const { data } = await API.get('/products', { params });
      setProducts(data);
    } catch {
      setErr('Failed to load deals');
    }
  };

  useEffect(() => {
    fetchDeals();
  }, [category]);

  const handleRequest = async (productId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    const qty = Number(quantities[productId] || 1);
    try {
      await API.post('/orders', { productId, quantityRequested: qty });
      setMsg('Request sent! Check "My Orders" for shop approval.');
      setErr('');
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed to send request');
      setMsg('');
    }
  };

  return (
    <div style={styles.container}>
      <h1>Nearby Near-Expiry Deals</h1>
      {msg && <div style={styles.success}>{msg}</div>}
      {err && <div style={styles.error}>{err}</div>}

      <div style={styles.filterBar}>
        <input
          placeholder="Filter by area (e.g., Madhapur)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          style={styles.input}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
          <option value="All">All Categories</option>
          <option value="Groceries">Groceries</option>
          <option value="Dairy">Dairy</option>
          <option value="Bakery">Bakery</option>
          <option value="Snacks">Snacks</option>
          <option value="Beverages">Beverages</option>
        </select>
        <button onClick={fetchDeals} style={styles.btnPrimary}>Search</button>
      </div>

      {products.length === 0 ? (
        <p style={{ marginTop: '20px' }}>No near-expiry deals found right now.</p>
      ) : (
        <div style={styles.grid}>
          {products.map((p) => {
            const discountPct = Math.round(((p.originalPrice - p.discountedPrice) / p.originalPrice) * 100);
            return (
              <div key={p._id} style={styles.card}>
                <div style={styles.badge}>{discountPct}% OFF</div>
                <h3 style={{ margin: '4px 0' }}>{p.name}</h3>
                <p style={{ fontSize: '13px', color: '#4b5563', margin: '2px 0' }}>
                  {p.shopId?.shopName} • {p.shopId?.area}
                </p>
                <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '8px 0' }}>
                  ₹{p.discountedPrice}{' '}
                  <span style={{ fontSize: '14px', color: '#9ca3af', textDecoration: 'line-through' }}>
                    ₹{p.originalPrice}
                  </span>
                </p>
                <p style={{ fontSize: '13px', color: '#dc2626', margin: '2px 0' }}>
                  Expires: {new Date(p.expiryDate).toLocaleDateString()}
                </p>
                <p style={{ fontSize: '13px', margin: '2px 0 10px' }}>Available: {p.quantity} left</p>

                {(!user || user.role === 'buyer') && (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="number"
                      min="1"
                      max={p.quantity}
                      value={quantities[p._id] || 1}
                      onChange={(e) => setQuantities({ ...quantities, [p._id]: e.target.value })}
                      style={{ ...styles.input, width: '70px' }}
                    />
                    <button onClick={() => handleRequest(p._id)} style={{ ...styles.btnPrimary, flex: 1 }}>
                      Request Stock
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '1040px', margin: '24px auto', padding: '0 16px' },
  filterBar: { display: 'flex', gap: '10px', margin: '16px 0 24px', flexWrap: 'wrap' },
  input: { padding: '9px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px' },
  btnPrimary: { background: '#10b981', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' },
  card: { position: 'relative', background: '#fff', padding: '18px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  badge: { display: 'inline-block', background: '#fef3c7', color: '#92400e', fontSize: '12px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '12px', marginBottom: '6px' },
  success: { background: '#d1fae5', color: '#065f46', padding: '10px 14px', borderRadius: '6px', marginBottom: '12px' },
  error: { background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: '6px', marginBottom: '12px' },
};