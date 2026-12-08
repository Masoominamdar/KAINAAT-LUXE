import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";

function Wishlist() {
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const {
    wishlistItems,
    toggleWishlist,
  } = useWishlist();

  function moveToCart(product) {
    addToCart(product);
    toggleWishlist(product);
  }

  return (
    <main className="wishlist-page">
      <p className="wishlist-eyebrow">YOUR PERSONAL COLLECTION</p>

      <h1 className="wishlist-heading">My Wishlist ♡</h1>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-wishlist-icon">♡</div>

          <h2>Your wishlist is waiting!</h2>

          <p>
            Save the pieces you love and find them here whenever you return.
          </p>

          <button
            className="wishlist-shop-btn"
            onClick={() => navigate("/")}
          >
            DISCOVER PRODUCTS
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <article className="wishlist-card" key={product.id}>
              <button
                className="wishlist-remove-btn"
                type="button"
                aria-label="Remove from wishlist"
                onClick={() => toggleWishlist(product)}
              >
                ♥
              </button>

              <div
                className="wishlist-image-box"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img src={product.image} alt={product.title} />
              </div>

              <p className="wishlist-product-category">
                {product.category}
              </p>

              <h3
                className="wishlist-product-title"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                {product.title}
              </h3>

              <p className="wishlist-product-price">
                ${product.price.toFixed(2)}
              </p>

              <button
                className="wishlist-add-cart-btn"
                type="button"
                onClick={() => moveToCart(product)}
              >
                ADD TO BAG 🛍️
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;