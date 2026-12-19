import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import API from '../api/axios';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const loadOrders = async () => {
    try {
      const { data } = await API.get('/orders/buyer');
      setOrders(data);
    } catch {
      setErr('Failed to load orders');
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handlePay = async (orderId) => {
    try {
      await API.patch(`/orders/${orderId}/pay`);
      setMsg('Payment successful! Show the QR code at the shop for pickup.');
      setErr('');
      loadOrders();
    } catch (error) {
      setErr(error.response?.data?.message || 'Payment failed');
    }
  };

  return (
    <div style={styles.container}>
      <h1>My Orders</h1>
      {msg && <div style={styles.success}>{msg}</div>}
      {err && <div style={styles.error}>{err}</div>}

      {orders.length === 0 ? (
        <p>You haven't requested any deals yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {orders.map((o) => (
            <div key={o._id} style={styles.card}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 6px' }}>{o.productId?.name}</h3>
                <p style={{ margin: '2px 0', fontSize: '14px' }}>
                  Shop: <strong>{o.shopId?.shopName}</strong> ({o.shopId?.area})
                </p>
                <p style={{ margin: '2px 0', fontSize: '14px' }}>
                  Qty: {o.quantityRequested} | Total: <strong>₹{o.totalPrice}</strong>
                </p>
                <p style={{ margin: '6px 0', fontSize: '14px' }}>
                  Status: <span style={styles.status}>{o.status.toUpperCase()}</span>
                </p>

                {o.status === 'accepted' && (
                  <button onClick={() => handlePay(o._id)} style={styles.btnPrimary}>
                    Pay Now (Demo)
                  </button>
                )}
              </div>

              {o.qrToken && (o.status === 'accepted' || o.status === 'paid') && (
                <div style={styles.qrBox}>
                  <QRCodeSVG value={o.qrToken} size={110} />
                  <div style={{ fontSize: '12px', fontWeight: 'bold', marginTop: '6px' }}>{o.qrToken}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>
                    {o.status === 'paid' ? 'Ready for pickup' : 'Pay first to pick up'}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '820px', margin: '24px auto', padding: '0 16px' },
  card: { background: '#fff', padding: '18px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' },
  qrBox: { textAlign: 'center', padding: '10px', border: '1px solid #e5e7eb', borderRadius: '8px', background: '#f9fafb' },
  status: { background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' },
  btnPrimary: { marginTop: '8px', background: '#10b981', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' },
  success: { background: '#d1fae5', color: '#065f46', padding: '10px 14px', borderRadius: '6px', marginBottom: '12px' },
  error: { background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: '6px', marginBottom: '12px' },
};