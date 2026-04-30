import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, ShoppingCart, LogIn, LogOut, UserPlus, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { user, logout, isLoggedIn } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <ShoppingBag size={26} />
          ShopNest
        </Link>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
        </form>

        {/* Actions */}
        <div className="navbar-actions">
          <Link to="/cart" className="navbar-actions cart-btn" title="Cart">
            <ShoppingCart size={20} />
            Cart
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount > 9 ? '9+' : cartCount}</span>
            )}
          </Link>

          <div className="nav-divider" />

          {isLoggedIn ? (
            <>
              <span style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', fontSize:'0.9rem', color:'var(--text-secondary)' }}>
                <User size={16} />
                {user.username}
              </span>
              <button onClick={handleLogout} title="Logout">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" title="Login">
                <LogIn size={18} />
                Login
              </Link>
              <Link to="/register" className="btn-primary-nav" title="Register">
                <UserPlus size={16} />
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
