// Import the CSS for our hero section.
import "./Hero.css";

// Create the Hero component.
function Hero() {
  return (
    <section className="hero">

      {/* Left side: Text and button */}
      <div className="hero-content">

        <p className="hero-eyebrow">
          THE ART OF EVERYDAY LUXURY
        </p>

        <h1 className="hero-title">
          Discover Your
          <br />

          <span>Own Universe.</span>
        </h1>

        <p className="hero-description">
          From timeless fashion to beautiful little treasures,
          discover pieces that make every moment special.
        </p>

        <a href="#products" className="hero-button">
          EXPLORE THE COLLECTION
          <span aria-hidden="true">→</span>
        </a>

        <p className="hero-note">
          ✦ Curated with love. Chosen for you.
        </p>

      </div>

      {/* Right side: Hero image */}
      <div className="hero-image-wrapper">

        <img
          src="/kainaat-hijab-hero.png"
          alt="Elegant fashion inspired by Kainaat Luxe"
          className="hero-image"
        />

      </div>

    </section>
  );
}

// Export the Hero component.
export default Hero;