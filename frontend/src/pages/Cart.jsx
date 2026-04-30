import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

function Cart() {
  const { cartItems, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setCheckedOut(true);
  };

  const handleUpdateQty = (item, newQty) => {
    if (newQty > item.stock) {
      // We can't use alert() easily here without it being annoying, 
      // so we just prevent the update. 
      // But adding a visual cue is better.
      return;
    }
    updateQty(item._id, newQty);
  };

  const shipping = cartItems.length > 0 ? (cartTotal >= 100 ? 0 : 15.00) : 0;
  const total = cartTotal + shipping;

  if (checkedOut) {
    return (
      <div className="state-box" style={{ minHeight: 'calc(100vh - 64px)' }}>
        <CheckCircle size={64} color="var(--success)" />
        <h3 style={{ fontSize: '1.5rem', color: 'var(--success)' }}>Order Placed Successfully!</h3>
        <p>Thank you for shopping with ShopNest. Your order is being processed.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: 16 }}>
          <ShoppingBag size={17} /> Continue Shopping
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="state-box" style={{ minHeight: 'calc(100vh - 64px)' }}>
        <span className="state-icon">🛒</span>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>
          <ShoppingBag size={17} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      {/* Left: Items */}
      <div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 20 }}>
          <h1 className="cart-section-title">Shopping Cart ({cartItems.length})</h1>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)}>
            <ArrowLeft size={15} /> Back
          </button>
        </div>

        {cartItems.map(item => (
          <div className="cart-item" key={item._id}>
            <img
              className="cart-item-img"
              src={item.image}
              alt={item.name}
              onError={e => { e.target.src = 'https://via.placeholder.com/88x88?text=Product'; }}
            />

            <div className="cart-item-info">
              {item.category && <p className="cart-item-category">{item.category}</p>}
              <p className="cart-item-name">{item.name}</p>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>

              <div className="cart-qty-controls">
                <button
                  className="qty-btn"
                  onClick={() => handleUpdateQty(item, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={13} />
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => handleUpdateQty(item, item.quantity + 1)}
                  disabled={item.quantity >= item.stock}
                  aria-label="Increase quantity"
                >
                  <Plus size={13} />
                </button>
                {item.quantity >= item.stock && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AlertCircle size={10} /> Max stock reached
                  </span>
                )}
              </div>
            </div>

            <div style={{ textAlign:'right', marginLeft: 8 }}>
              <p style={{ fontWeight:700, fontSize:'1rem', marginBottom:10 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item._id)}
                title="Remove item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Summary */}
      <div className="order-summary">
        <h2 className="order-summary-title">Order Summary</h2>

        <div className="summary-row">
          <span>Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span style={{ color: shipping === 0 ? 'var(--success)' : undefined }}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        {shipping > 0 && (
          <p style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginBottom: 4 }}>
            Free shipping on orders over $100!
          </p>
        )}

        <div className="summary-row total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button
          className="btn btn-primary btn-full btn-lg"
          onClick={handleCheckout}
          style={{ marginTop: 18 }}
        >
          Checkout — ${total.toFixed(2)}
        </button>

        <Link to="/" className="btn btn-ghost btn-full" style={{ marginTop: 10 }}>
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Cart;
