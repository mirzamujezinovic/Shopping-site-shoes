import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h1>ShoppingCart</h1>

        <p className="subtitle">Premium sneaker & fashion store</p>

        <div className="footer-info">
          <p>Novi Pazar 36300</p>
          <p>mirzamujezinovic212@gmail.com</p>
          <p>+381 66 631 0631</p>
        </div>

        <div className="social-icons">
          <a href="https://www.facebook.com" target="_blank"><FaFacebookF /></a>
          <a href="https://www.twitter.com" target="_blank"><FaTwitter /></a>
          <a href="https://www.instagram.com" target="_blank"><FaInstagram /></a>
        </div>

        <p className="copy">© 2024 ShoppingCart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;