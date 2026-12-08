import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";
import {Link} from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <p className="cart-eyebrow">YOUR LITTLE LUXURIES</p>

      <h1 className="cart-heading">My Shopping Bag</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">♡</div>

          <h2>Your bag is waiting for you!</h2>

          <p>
            You haven't added anything to your bag yet.
            Discover something beautiful today.
          </p>

          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/")}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-list">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-item-details">
                  <p className="cart-item-category">
                    {item.category}
                  </p>

                  <h3>{item.title}</h3>

                  <p className="cart-item-price">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item-btn"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <p className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="checkout-btn">
              PROCEED TO CHECKOUT →
            </Link>

            <button
              className="continue-shopping-link"
              type="button"
              onClick={() => navigate("/")}
            >
              ← Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;