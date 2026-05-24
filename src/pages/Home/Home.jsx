import Slogan from "../../components/Slogan/Slogan";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Slogan />

      <section className="why-brutal">
        <div className="why-left">
          <h2>
            Why people choose <span>us</span>
          </h2>

          <p>
            We are not just another online store.
            We deliver speed, trust, and premium products at the best price.
          </p>

          <div className="stats">
            <div>
              <h3>10k+</h3>
              <p>Orders</p>
            </div>
            <div>
              <h3>4.9★</h3>
              <p>Rating</p>
            </div>
            <div>
              <h3>24h</h3>
              <p>Delivery</p>
            </div>
          </div>
        </div>

        <div className="why-right">
          <div className="glass-card">
            <h3>🔥 Premium Experience</h3>
            <p>
              Smooth UI, fast checkout, and real discounts that matter.
            </p>
          </div>

          <div className="glass-card">
            <h3>⚡ Lightning Fast</h3>
            <p>
              Everything is optimized for speed and mobile users.
            </p>
          </div>

          <div className="glass-card">
            <h3>🔒 Secure Payments</h3>
            <p>
              Your data is protected with modern security systems.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}