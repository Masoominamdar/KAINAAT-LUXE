import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { getAllProducts } from "../services/productService";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and category filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch products from the API
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await getAllProducts();

        // Supports either an Axios response or a direct products array
        const productData = Array.isArray(response)
          ? response
          : response.data;

        setProducts(productData);
      } catch (err) {
        console.error("Product loading error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Get unique categories from the products
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  // Apply search and category filtering together
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <h2 className="status-message">
        Loading your lovely finds... 🩷
      </h2>
    );
  }

  if (error) {
    return <h2 className="status-message">{error}</h2>;
  }

  return (
    <main className="home-page">
      <p className="section-eyebrow">CURATED WITH LOVE</p>

      <h1>Discover Your Favourites</h1>

      <p className="home-subtitle">
        Little luxuries, beautiful finds, and pieces made for you.
      </p>

      <h2 className="section-title" id="products">
        The Collection
      </h2>

      {/* Search products by name */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Filter products by category */}
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Show matching products */}
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="no-products">
          <p>♡</p>
          <h3>No products found</h3>
          <p>Try another search or choose a different category.</p>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;