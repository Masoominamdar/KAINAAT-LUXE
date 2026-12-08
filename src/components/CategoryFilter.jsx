import "./CategoryFilter.css";

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="category-filter">
      <button
        type="button"
        className={`category-button ${
          selectedCategory === "all" ? "active" : ""
        }`}
        onClick={() => setSelectedCategory("all")}
      >
        All Products
      </button>

      {categories.map((category) => (
        <button
          type="button"
          key={category}
          className={`category-button ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;