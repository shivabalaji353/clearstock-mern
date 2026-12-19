import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>ClearStock</Link>
      <div style={styles.links}>
        {!user ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.btnPrimary}>Register</Link>
          </>
        ) : (
          <>
            {user.role === 'shop_owner' ? (
              <Link to="/shop" style={styles.link}>Shop Dashboard</Link>
            ) : (
              <>
                <Link to="/deals" style={styles.link}>Nearby Deals</Link>
                <Link to="/orders" style={styles.link}>My Orders</Link>
              </>
            )}
            <span style={styles.badge}>
              {user.name} ({user.role === 'shop_owner' ? 'Shop' : 'Buyer'})
            </span>
            <button onClick={handleLogout} style={styles.btnOutline}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 24px', background: '#111827', color: '#fff' },
  brand: { fontSize: '20px', fontWeight: 'bold', color: '#10b981', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#e5e7eb', textDecoration: 'none', fontSize: '15px' },
  badge: { fontSize: '13px', color: '#9ca3af' },
  btnPrimary: { background: '#10b981', color: '#fff', padding: '7px 14px', borderRadius: '6px', textDecoration: 'none', fontWeight: '500' },
  btnOutline: { background: 'transparent', border: '1px solid #4b5563', color: '#fff', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' },
};