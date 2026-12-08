// Import React hooks and existing cart functionality.
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  // Get cart information from CartContext.
  const { cartItems, cartTotal, cartCount } = useCart();

  // Store customer information.
 // Load previously saved customer details when the page opens
const [formData, setFormData] = useState(() => {
  const savedDetails = localStorage.getItem("kainaat-customer-details");

  return savedDetails
    ? JSON.parse(savedDetails)
    : {
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
      };
});

  const navigate = useNavigate();

  // Update form fields whenever the user types.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Validate the form and continue to confirmation.
  function handleSubmit(event) {
    event.preventDefault();

    if (cartCount === 0) {
      alert("Your bag is empty. Please add products first.");
      navigate("/");
      return;
    }

    // Save order information for our demo checkout.
    const order = {
      customer: formData,
      items: cartItems,
      total: cartTotal,
      orderDate: new Date().toISOString(),
    };

    localStorage.setItem("kainaat-customer-details", JSON.stringify(order));

    // We'll connect this to our confirmation page next.
    alert("Your details have been saved successfully!");
  }

  // Do not show checkout if the bag is empty.
  if (cartCount === 0) {
    return (
      <main className="checkout-empty">
        <h2>Your bag is waiting for something lovely 💗</h2>
        <p>Add a few favourites before proceeding to checkout.</p>

        <Link to="/" className="checkout-button">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      {/* Page heading */}
      <header className="checkout-heading">
        <p className="checkout-eyebrow">A LITTLE LUXURY, JUST FOR YOU</p>
        <h1>Secure Your Order</h1>
        <p>Complete your details to prepare your delivery.</p>
      </header>

      <div className="checkout-layout">
        {/* Customer and delivery form */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="checkout-section">
            <h2>Customer Information</h2>

            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              autoComplete="tel"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Delivery Address</h2>

            <label htmlFor="address">Full Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="House number, street, area"
              autoComplete="street-address"
              rows="3"
              required
            />

            <div className="checkout-form-row">
              <div>
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  autoComplete="address-level2"
                  required
                />
              </div>

              <div>
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  autoComplete="address-level1"
                  required
                />
              </div>
            </div>

            <label htmlFor="pincode">PIN Code</label>
            <input
              id="pincode"
              name="pincode"
              type="text"
              inputMode="numeric"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="6-digit PIN code"
              pattern="[0-9]{6}"
              title="Enter a valid 6-digit PIN code"
              autoComplete="postal-code"
              required
            />
          </section>

          <button type="submit" className="checkout-button">
            PLACE DEMO ORDER →
          </button>

          <p className="checkout-disclaimer">
            This is a demonstration checkout. No payment will be taken.
          </p>
        </form>

        {/* Order summary */}
        <aside className="checkout-summary">
          <h2>Your Order</h2>

          <div className="checkout-items">
            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="checkout-item-info">
                  <h3>{item.title}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-total-row">
            <span>Items</span>
            <span>{cartCount}</span>
          </div>

          <div className="checkout-total-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="checkout-total-row checkout-grand-total">
            <span>Total</span>
            <span>₹{Number(cartTotal).toFixed(2)}</span>
          </div>

          <Link to="/cart" className="checkout-edit-link">
            ← Edit your bag
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;