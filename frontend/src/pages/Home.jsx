import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Eye, Tag, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';

function Toast({ msg, type }) {
  if (!msg) return null;
  return <div className={`toast ${type}`}>{msg}</div>;
}

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Accessories', 'Footwear', 'Home & Kitchen', 'Fitness', 'Office'];

function Home() {
  const [products, setProducts]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');
  const [toast, setToast]             = useState({ msg: '', type: '' });
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart }                 = useCart();

  const searchQuery = searchParams.get('search') || '';
  const category    = searchParams.get('category') || 'All';

  const fetchProducts = useCallback(() => {
    setLoading(true);
    setError('');
    
    // Build query string for backend
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (category && category !== 'All') params.append('category', category);

    axios.get(`/api/products?${params.toString()}`)
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load products:', err);
        setError('Failed to load products. Please check your connection.');
        setLoading(false);
      });
  }, [searchQuery, category]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 2500);
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.stock <= 0) {
      showToast('Sorry, this item is out of stock!', 'error');
      return;
    }
    
    addToCart(product);
    showToast(`"${product.name}" added to cart!`, 'success');
  };

  const handleCategoryChange = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'All') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    setSearchParams(params);
  };

  return (
    <>
      {/* Hero Banner */}
      <div className="hero-banner">
        <h1>Welcome to ShopNest 🛍️</h1>
        <p>Discover quality products at great prices. From electronics to fashion — all in one place.</p>
      </div>

      <div className="container" style={{ paddingTop: 0, paddingBottom: 48 }}>
        
        {/* Category Filters */}
        <div style={{ marginBottom: 32, display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`btn ${category === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem' }}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Section header */}
        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 className="section-title">
              {category !== 'All' ? category : 'Featured Products'}
            </h2>
            {searchQuery && (
              <p className="section-subtitle">
                Search results for <strong>"{searchQuery}"</strong> — {products.length} found
              </p>
            )}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="state-box">
            <span className="state-icon">⚠️</span>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={fetchProducts} style={{ marginTop: 12 }}>
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && products.length === 0 && (
          <div className="state-box">
            <span className="state-icon">📦</span>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
            <button className="btn btn-outline" onClick={() => setSearchParams({})} style={{ marginTop: 12 }}>
              Clear All Filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map(product => (
              <div className="product-card" key={product._id}>
                <Link to={`/product/${product._id}`} style={{ display:'contents' }}>
                  <div className="product-card-image">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.category && (
                      <span className="product-card-badge">{product.category}</span>
                    )}
                    {product.stock === 0 && (
                      <div style={{ position:'absolute', inset:0, background:'rgba(255,255,255,0.7)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                        <span style={{ background:'var(--danger)', color:'#fff', padding:'5px 12px', borderRadius:'20px', fontWeight:700, fontSize:'0.75rem' }}>
                          OUT OF STOCK
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
                <div className="product-card-body">
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
                    <p className="product-card-category">{product.category}</p>
                    <span style={{ fontSize:'0.7rem', color: product.stock > 5 ? 'var(--success)' : product.stock > 0 ? 'var(--accent)' : 'var(--danger)', fontWeight:600 }}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>
                  <Link to={`/product/${product._id}`}>
                    <h3 className="product-card-name">{product.name}</h3>
                  </Link>
                  <p className="product-card-price">${product.price.toFixed(2)}</p>
                  <div className="product-card-actions">
                    <button
                      className={`btn ${product.stock > 0 ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ flex: 1 }}
                      onClick={(e) => handleAddToCart(e, product)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart size={15} /> Add to Cart
                    </button>
                    <Link to={`/product/${product._id}`} className="btn btn-outline btn-sm" title="View Details">
                      <Eye size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Toast msg={toast.msg} type={toast.type} />
    </>
  );
}

export default Home;
