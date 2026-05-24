import "./Header.css";
import logo from "../../assets/shopping-logo.svg";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function Header() {
  const { productsInCart } = useContext(AppContext);

  return (
    <header className="header">
      <div className="wrapper">
        
        <NavLink to="/" className="logo">
          <img src={logo} alt="logo" className="shopping-logo" />
        </NavLink>

        <nav className="nav">
          <NavLink to="/products" className="nav-item">
            Products
          </NavLink>

          <NavLink to="/outlet" className="nav-item">
            Outlet
          </NavLink>

          <NavLink to="/cart" className="nav-item cart">
            <FaShoppingCart className="icon" />

            {productsInCart.length > 0 && (
              <span className="badge">
                {productsInCart.length}
              </span>
            )}
          </NavLink>
        </nav>

      </div>
    </header>
  );
}