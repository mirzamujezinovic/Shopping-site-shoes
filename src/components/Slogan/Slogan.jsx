import "./Slogan.css";
import { Link } from "react-router-dom";

export default function Slogan() {
  return (
    <section className="hero">
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1>
          Discover<span>.</span> Shop<span>.</span> Enjoy<span>.</span>
        </h1>

        <p className="subtitle">
          Explore premium fashion, electronics, and lifestyle products.
          <br />
          Built for modern shopping experience.
        </p>

        <Link to="/products" className="hero-link">
          <button className="hero-button">See our products</button>
        </Link>

        <div className="partners">
          <p>Trusted by</p>
          <div className="logos">
            <img src="https://cdn.freebiesupply.com/logos/thumbs/2x/nike-4-logo.png"  style={{ width: "100px", height: "80px"}}/>
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Adidas_logo.png"  style={{ width: "100px", height: "80px"}}/>
          </div>
        </div>
      </div>
    </section>
  );
}