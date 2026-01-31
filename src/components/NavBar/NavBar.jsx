import React, { useContext } from "react";
import "./NavBar.css";
import logo from "../../assets/logo.jpg";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const NavBar = () => {
  const { user, logout } = useContext(AuthContext);
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        setCurrency({ name: "usd", symbol: "$" });
        break;
      case "eur":
        setCurrency({ name: "eur", symbol: "€" });
        break;
      case "inr":
        setCurrency({ name: "inr", symbol: "₹" });
        break;
      default:
        setCurrency({ name: "usd", symbol: "$" });
    }
  };

  return (
    <div className="navbar h-18 flex items-center justify-between py-10 md:py-5 px-10 text-gray-300 border-b-2">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link to="/">
          <img
            src={logo}
            className="h-8 w-8 md:h-10 md:w-10 rounded-full"
            alt="Logo"
          />
        </Link>
        <span className="text-white font-bold text-lg p-2 md:text-xl">
          Cryptoplace
        </span>
      </div>

      {/* Menu */}
      <ul className="flex gap-6 md:gap-10 list-none cursor-pointer">
        <Link to="/"><li>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-3 md:gap-5">
        
        {/* Currency */}
        <select
          onChange={currencyHandler}
          className="px-3 py-2 rounded-md border-2 border-white text-black bg-white"
        >
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>

        {/* Auth Buttons */}
        {!user ? (
          <>
            <Link to="/login">
              <button className="auth-btn">Sign In</button>
            </Link>

            <Link to="/signup">
              <button className="auth-btn signup">Sign Up</button>
            </Link>
          </>
        ) : (
          <button onClick={logout} className="auth-btn logout">
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default NavBar;
