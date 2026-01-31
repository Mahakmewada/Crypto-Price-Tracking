import React, { useContext, useEffect, useState } from "react";
import "./Home.css";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);

  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const coinsPerPage = 10;

  // Input handler with live search
  const inputHandler = (event) => {
    const value = event.target.value;
    setInput(value);

    const filteredCoins = allCoin.filter((coin) =>
      coin.name.toLowerCase().includes(value.toLowerCase())
    );

    setDisplayCoin(filteredCoins);
    setCurrentPage(1); 
    // reset page on search
  };

  
  const searchHandler = (event) => {
    event.preventDefault();
   
    setCurrentPage(1);
  };

  // Update display coins when allCoin changes
  useEffect(() => {
    setDisplayCoin(allCoin);
    setCurrentPage(1);
  }, [allCoin]);

  // Pagination calculations
  const indexOfLastCoin = currentPage * coinsPerPage;
  const indexOfFirstCoin = indexOfLastCoin - coinsPerPage;
  const currentCoins = displayCoin.slice(indexOfFirstCoin, indexOfLastCoin);
  const totalPages = Math.ceil(displayCoin.length / coinsPerPage);

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Largest <br /> Crypto MarketPlace
        </h1>
        <p>
          Welcome to the World's largest cryptocurrency MarketPlace.
          Sign up to explore more about cryptos.
        </p>

        <form onSubmit={searchHandler}>
          <input
            onChange={inputHandler}
            list="coinList"
            value={input}
            type="text"
            placeholder="Search crypto..."
            required
          />

          <datalist id="coinList">
            {allCoin.map((item, index) => (
              <option key={index} value={item.name} />
            ))}
          </datalist>

          <button type="submit">Search</button>
        </form>
      </div>

      <div className="crypt-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className="market-cap">Market Cap</p>
        </div>

        {currentCoins.map((item) => (
          <Link to={`/coin/${item.id}`} className="table-layout" key={item.id}>
            <p>{item.market_cap_rank}</p>

            <p className="coin">
              <img src={item.image} alt={item.name} />
              {item.name}
            </p>

            <p>
              {currency.symbol}
              {item.current_price.toLocaleString()}
            </p>

            <p
              className={item.price_change_percentage_24h > 0 ? "green" : "red"}
              style={{ textAlign: "center" }}
            >
              {item.price_change_percentage_24h?.toFixed(2)}%
            </p>

            <p className="market-cap">
              {currency.symbol}
              {item.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}

        {/* Pagination Buttons */}
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
