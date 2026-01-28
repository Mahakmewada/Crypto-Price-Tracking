import React, { useContext } from "react";
import "./NavBar.css";
import logo from "../../assets/logo.jpg";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom"; 

const NavBar = () => {
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd": {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
      case "eur": {
        setCurrency({ name: "eur", symbol: "€" });
        break;
      }
      case "inr": {
        setCurrency({ name: "inr", symbol: "₹" });
        break;
      }

      default: {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
    }
  };
  return (
    <div className="navbar h-18 flex items-center justify-between py-10 md:py-5 px-10 text-gray-300 border-b-2">
      <div className="flex items-center gap-2">
       <Link to = {'/'}> 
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

      <ul className="flex gap-6 md:gap-10 list-none cursor-pointer">
       
        <Link to = {'/'}>  <li>Home</li>    </Link> 
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <div className="flex items-center gap-3 md:gap-5">
        <select
          onChange={currencyHandler}
          className="px-3 py-2 rounded-md border-2 border-white text-black bg-white"
        >
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>

        <button className="md:px-5 text-sm md:text-15 flex items-center gap-2 px-5 py-2 rounded-xl text-[15px] font-medium text-[#393939] bg-white cursor-pointer">
          Sign up ↗
        </button>
      </div>
    </div>
  );
};

export default NavBar;
