import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const wishlisted = isWishlisted(product.id);

  function openProductDetails() {
    navigate(`/product/${product.id}`);
  }

  function handleAddToCart() {
    addToCart(product);
    alert("Added to your shopping bag! 🩷");
  }

  return (
    <div className="product-card">
      <button
  className={`wishlist-button ${wishlisted ? "wishlisted" : ""}`}
  type="button"
  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
  onClick={() => toggleWishlist(product)}
>
  {wishlisted ? "♥" : "♡"}
</button>

      <div
        className="product-image-container clickable-product"
        onClick={openProductDetails}
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </div>

      <p className="product-category">{product.category}</p>

      <h3
        className="product-name clickable-product"
        onClick={openProductDetails}
      >
        {product.title}
      </h3>

      <p className="product-price">
        ${product.price.toFixed(2)}
      </p>

      <button
        className="add-to-cart-btn"
        type="button"
        onClick={handleAddToCart}
      >
        ADD TO BAG 🛍️
      </button>
    </div>
  );
}

export default ProductCard;