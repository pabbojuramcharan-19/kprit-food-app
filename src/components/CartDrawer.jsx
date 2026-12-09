import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBasket,
  ArrowRight,
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer({ open, onClose }) {
  const { cartItems, subtotal, update, remove } = useCart();
  if (!open) return null;
  const delivery = subtotal === 0 || subtotal >= 299 ? 0 : 25;
  return (
    <div
      className="drawer-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="cart-drawer">
        <div className="drawer-head">
          <div>
            <span className="eyebrow">YOUR BASKET</span>
            <h2>
              My Cart <small>({cartItems.length} items)</small>
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X />
          </button>
        </div>
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-cart-icon">
              <ShoppingBasket size={34} />
            </span>
            <h3>Your cart is feeling light</h3>
            <p>Add a few fresh favourites to get started.</p>
            <button className="primary-button" onClick={onClose}>
              Explore products <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(({ product, quantity }) => (
                <div className="cart-line" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="cart-line-info">
                    <b>{product.name}</b>
                    <span>
                      {product.qty} · ₹{product.price}
                    </span>
                    <strong>₹{product.price * quantity}</strong>
                  </div>
                  <div className="cart-line-actions">
                    <div className="quantity-control">
                      <button
                        onClick={() => update(product.id, quantity - 1)}
                        aria-label="Decrease"
                      >
                        <Minus size={13} />
                      </button>
                      <b>{quantity}</b>
                      <button
                        onClick={() => update(product.id, quantity + 1)}
                        aria-label="Increase"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      className="remove-button"
                      onClick={() => remove(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <b>₹{subtotal}</b>
              </div>
              <div>
                <span>Delivery fee</span>
                <b>{delivery === 0 ? "FREE" : `₹${delivery}`}</b>
              </div>
              {subtotal > 0 && subtotal < 299 && (
                <p className="delivery-hint">
                  Add ₹{299 - subtotal} more for free delivery.
                </p>
              )}
              <div className="cart-total">
                <span>Total</span>
                <strong>₹{subtotal + delivery}</strong>
              </div>
              <button
                className="checkout-button"
                onClick={() =>
                  alert(
                    "Order Placed!",
                  )
                }
              >
                Proceed to checkout <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
