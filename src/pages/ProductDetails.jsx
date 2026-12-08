import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllProducts } from "../services/productService";
import "./ProductDetails.css";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await getAllProducts();
        const productData = Array.isArray(response)
          ? response
          : response.data;

        const selectedProduct = productData.find(
          (item) => item.id === Number(id)
        );

        if (!selectedProduct) {
          setError("Sorry, this product could not be found.");
        } else {
          setProduct(selectedProduct);
        }
      } catch (err) {
        console.error("Product details error:", err);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="details-status">Loading product details... 🩷</h2>;
  }

  if (error) {
    return <h2 className="details-status">{error}</h2>;
  }

  return (
    <main className="product-details-page">
      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        ← Back to Shopping
      </button>

      <div className="product-details-card">
        <div className="details-image-box">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="details-rating">
            ⭐ {product.rating?.rate ?? "N/A"}
            <span> ({product.rating?.count ?? 0} reviews)</span>
          </p>

          <p className="details-price">
            ${product.price.toFixed(2)}
          </p>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-add-button"
            onClick={() => {
                addToCart(product);
                alert("Added to bag! 🩷");
            }}
          >
            ADD TO BAG 🛍️
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;