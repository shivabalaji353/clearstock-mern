import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function ShopDashboard() {
  const [shop, setShop] = useState(null);
  const [shopForm, setShopForm] = useState({ shopName: '', address: '', area: '', phone: '' });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [productForm, setProductForm] = useState({
    barcode: '',
    name: '',
    category: 'Groceries',
    originalPrice: '',
    discountedPrice: '',
    quantity: '',
    expiryDate: '',
  });
  const [qrInput, setQrInput] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const loadData = async () => {
    try {
      const { data: myShop } = await API.get('/shops/me');
      setShop(myShop);
      setShopForm({
        shopName: myShop.shopName,
        address: myShop.address,
        area: myShop.area,
        phone: myShop.phone,
      });
    } catch {
      setShop(null);
    }

    try {
      const { data: myProds } = await API.get('/products/my');
      setProducts(myProds);
      const { data: myOrders } = await API.get('/orders/shop');
      setOrders(myOrders);
    } catch {
      // Ignore if shop isn't set up yet
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const flash = (message, isError = false) => {
    if (isError) {
      setErr(message);
      setMsg('');
    } else {
      setMsg(message);
      setErr('');
    }
  };

  const handleSaveShop = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/shops', shopForm);
      setShop(data);
      flash('Shop profile saved!');
      loadData();
    } catch (error) {
      flash(error.response?.data?.message || 'Failed to save shop', true);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await API.post('/products', productForm);
      setProductForm({
        barcode: '',
        name: '',
        category: 'Groceries',
        originalPrice: '',
        discountedPrice: '',
        quantity: '',
        expiryDate: '',
      });
      flash('Product listed!');
      loadData();
    } catch (error) {
      flash(error.response?.data?.message || 'Failed to add product', true);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      flash('Product removed.');
      loadData();
    } catch (error) {
      flash(error.response?.data?.message || 'Failed to delete product', true);
    }
  };

  const handleOrderAction = async (id, action) => {
    try {
      await API.patch(`/orders/${id}/${action}`);
      flash(`Order ${action}ed!`);
      loadData();
    } catch (error) {
      flash(error.response?.data?.message || `Failed to ${action} order`, true);
    }
  };

  const handleVerifyQR = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/orders/verify-qr', { qrToken: qrInput });
      flash(data.message);
      setQrInput('');
      loadData();
    } catch (error) {
      flash(error.response?.data?.message || 'QR verification failed', true);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Shop Owner Dashboard</h1>
      {msg && <div style={styles.success}>{msg}</div>}
      {err && <div style={styles.error}>{err}</div>}

      {/* 1. Shop Profile */}
      <section style={styles.card}>
        <h2>{shop ? `Shop Profile: ${shop.shopName}` : 'Step 1: Set Up Your Shop'}</h2>
        <form onSubmit={handleSaveShop} style={styles.gridForm}>
          <input
            placeholder="Shop Name"
            required
            value={shopForm.shopName}
            onChange={(e) => setShopForm({ ...shopForm, shopName: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Area / Locality (e.g., Madhapur)"
            required
            value={shopForm.area}
            onChange={(e) => setShopForm({ ...shopForm, area: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Full Address"
            required
            value={shopForm.address}
            onChange={(e) => setShopForm({ ...shopForm, address: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Phone Number"
            required
            value={shopForm.phone}
            onChange={(e) => setShopForm({ ...shopForm, phone: e.target.value })}
            style={styles.input}
          />
          <button type="submit" style={styles.btnPrimary}>Save Shop</button>
        </form>
      </section>

      {shop && (
        <>
          {/* 2. Verify Pickup QR */}
          <section style={styles.card}>
            <h2>Verify Buyer Pickup QR Token</h2>
            <form onSubmit={handleVerifyQR} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input
                placeholder="Enter QR Token (e.g. CS-A1B2C3D4E5F6)"
                required
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                style={{ ...styles.input, flex: 1, minWidth: '240px' }}
              />
              <button type="submit" style={styles.btnPrimary}>Verify & Complete Pickup</button>
            </form>
          </section>

          {/* 3. Add Near-Expiry Product */}
          <section style={styles.card}>
            <h2>Add Near-Expiry Stock</h2>
            <form onSubmit={handleAddProduct} style={styles.gridForm}>
              <input
                placeholder="Barcode (e.g., 8901234567890)"
                required
                value={productForm.barcode}
                onChange={(e) => setProductForm({ ...productForm, barcode: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Product Name"
                required
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                style={styles.input}
              />
              <select
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                style={styles.input}
              >
                <option value="Groceries">Groceries</option>
                <option value="Dairy">Dairy</option>
                <option value="Bakery">Bakery</option>
                <option value="Snacks">Snacks</option>
                <option value="Beverages">Beverages</option>
              </select>
              <input
                type="number"
                placeholder="Original Price (₹)"
                required
                value={productForm.originalPrice}
                onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                style={styles.input}
              />
              <input
                type="number"
                placeholder="Discounted Price (₹)"
                required
                value={productForm.discountedPrice}
                onChange={(e) => setProductForm({ ...productForm, discountedPrice: e.target.value })}
                style={styles.input}
              />
              <input
                type="number"
                placeholder="Quantity"
                required
                value={productForm.quantity}
                onChange={(e) => setProductForm({ ...productForm, quantity: e.target.value })}
                style={styles.input}
              />
              <input
                type="date"
                required
                value={productForm.expiryDate}
                onChange={(e) => setProductForm({ ...productForm, expiryDate: e.target.value })}
                style={styles.input}
              />
              <button type="submit" style={styles.btnPrimary}>List Product</button>
            </form>
          </section>

          {/* 4. Incoming Orders */}
          <section style={styles.card}>
            <h2>Incoming Buyer Requests ({orders.length})</h2>
            {orders.length === 0 ? (
              <p>No orders yet.</p>
            ) : (
              orders.map((o) => (
                <div key={o._id} style={styles.listItem}>
                  <div>
                    <strong>{o.productId?.name}</strong> — Qty: {o.quantityRequested} (₹{o.totalPrice})
                    <div style={{ fontSize: '13px', color: '#4b5563' }}>
                      Buyer: {o.buyerId?.name} | Status: <strong>{o.status.toUpperCase()}</strong>
                      {o.qrToken && ` | QR: ${o.qrToken}`}
                    </div>
                  </div>
                  {o.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleOrderAction(o._id, 'accept')} style={styles.btnPrimary}>Accept</button>
                      <button onClick={() => handleOrderAction(o._id, 'reject')} style={styles.btnDanger}>Reject</button>
                    </div>
                  )}
                </div>
              ))
            )}
          </section>

          {/* 5. My Listed Inventory */}
          <section style={styles.card}>
            <h2>My Listed Stock ({products.length})</h2>
            {products.length === 0 ? (
              <p>No products listed yet.</p>
            ) : (
              products.map((p) => (
                <div key={p._id} style={styles.listItem}>
                  <div>
                    <strong>{p.name}</strong> ({p.category}) — Barcode: {p.barcode}
                    <div style={{ fontSize: '13px', color: '#4b5563' }}>
                      ₹{p.discountedPrice} <s>₹{p.originalPrice}</s> | Qty: {p.quantity} | Expires: {new Date(p.expiryDate).toLocaleDateString()} | Status: {p.status}
                    </div>
                  </div>
                  <button onClick={() => handleDeleteProduct(p._id)} style={styles.btnDanger}>Delete</button>
                </div>
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '960px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' },
  card: { background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '12px' },
  gridForm: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' },
  input: { padding: '9px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px' },
  btnPrimary: { background: '#10b981', color: '#fff', border: 'none', padding: '9px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' },
  btnDanger: { background: '#ef4444', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', cursor: 'pointer' },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e5e7eb', gap: '12px', flexWrap: 'wrap' },
  success: { background: '#d1fae5', color: '#065f46', padding: '10px 14px', borderRadius: '6px' },
  error: { background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: '6px' },
};