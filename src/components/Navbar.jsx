// Import the CSS file for our navbar.
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { UserRound } from "lucide-react";

// Create the Navbar component.
function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="navbar">

      {/* Left section: Logo and brand name */}
      <div className="brand">

        <div className="brand-crown">♕</div>

        <h1 className="brand-name">
          KAINAAT LUXE
        </h1>

        <div className="brand-tagline">
          <span></span>
          <p>A Universe of Luxury</p>
          <span></span>
        </div>

      </div>

      {/* Middle section: Navigation links */}
<nav className="nav-links">
  <Link to="/" className="nav-link active">
    Home
  </Link>

  <a href="/#products" className="nav-link">
  Shop All
</a>

  <Link to="/wishlist" className="nav-link">
    ♡ Wishlist ({wishlistCount})
  </Link>

  <Link to="/cart" className="nav-link">
    🛍️ Bag ({cartCount})
  </Link>
</nav>

      {/* Right section: Search and profile */}
      <div className="nav-actions">

        <div className="search-box">

          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Find something lovely..."
            aria-label="Search products"
          />

        </div>

        <button
          className="profile-button"
          type="button"
          aria-label="My Profile"
      
        >
          <UserRound size={18} strokeWidth={2} />
        </button>

      </div>

    </header>
  );
}

// Export the component so App.jsx can use it.
export default Navbar;