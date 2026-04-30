import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, Tag, CheckCircle, Package, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [added, setAdded]     = useState(false);
  const [qty, setQty]         = useState(1);
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/products/${id}`)
      .then(res => { setProduct(res.data); setLoading(false); })
      .catch(err => {
        console.error(err);
        setError('Product not found.');
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    // Check if adding this qty exceeds stock (including what's already in cart)
    const inCart = cartItems.find(i => i._id === product._id);
    const currentQtyInCart = inCart ? inCart.quantity : 0;
    
    if (currentQtyInCart + qty > product.stock) {
      alert(`Sorry, only ${product.stock} items available in total.`);
      return;
    }

    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  if (loading) return (
    <div className="spinner-wrap">
      <div className="spinner" />
    </div>
  );

  if (error || !product) return (
    <div className="state-box">
      <span className="state-icon">⚠️</span>
      <h3>{error || 'Product not found'}</h3>
      <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: 12 }}>
        <ArrowLeft size={16} /> Back to Home
      </button>
    </div>
  );

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="container">
      <div className="product-detail-layout">
        {/* Image */}
        <div className="product-detail-img-wrap">
          <img src={product.image} alt={product.name} />
        </div>

        {/* Info */}
        <div className="product-detail-info">
          {/* Breadcrumb */}
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={`/?category=${product.category}`}>{product.category || 'Products'}</Link>
            <span>/</span>
            <span style={{ color:'var(--text-primary)', fontWeight:500 }}>{product.name}</span>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            {product.category && (
              <span className="chip"><Tag size={11} style={{ marginRight:4 }} />{product.category}</span>
            )}
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 4, 
              fontSize: '0.8rem', 
              fontWeight: 600, 
              color: isOutOfStock ? 'var(--danger)' : product.stock < 5 ? 'var(--accent)' : 'var(--success)'
            }}>
              {isOutOfStock ? <AlertCircle size={14} /> : <Package size={14} />}
              {isOutOfStock ? 'Out of Stock' : `${product.stock} items available`}
            </span>
          </div>

          <h1 className="product-detail-name">{product.name}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          
          <div style={{ margin: '24px 0', borderTop: '1px solid var(--border)', paddingTop: 20 }}>
            <h4 style={{ marginBottom: 8, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Full Description</h4>
            <p className="product-detail-desc">{product.description}</p>
          </div>

          {!isOutOfStock && (
            <>
              {/* Qty selector */}
              <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom: 24 }}>
                <span style={{ fontSize:'0.9rem', fontWeight:600, color:'var(--text-secondary)' }}>Quantity</span>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <button 
                    className="qty-btn" 
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                  >−</button>
                  <span className="qty-value" style={{ fontSize:'1rem', minWidth:32 }}>{qty}</span>
                  <button 
                    className="qty-btn" 
                    onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                    disabled={qty >= product.stock}
                  >+</button>
                </div>
                {qty >= product.stock && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>Limit reached</span>
                )}
              </div>

              {added && (
                <div className="auth-success" style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                  <CheckCircle size={16} /> Added to cart successfully!
                </div>
              )}

              <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <Link to="/" className="btn btn-outline btn-lg">
                  <ArrowLeft size={18} /> Keep Shopping
                </Link>
              </div>
            </>
          )}

          {isOutOfStock && (
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <button className="btn btn-ghost btn-lg" disabled>
                Out of Stock
              </button>
              <Link to="/" className="btn btn-outline btn-lg">
                <ArrowLeft size={18} /> Back to Products
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
