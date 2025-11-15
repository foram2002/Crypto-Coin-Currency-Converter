import { useContext, useEffect, useState } from 'react';
import './Home.css';
import { CoinContext } from '../../context/CoinContext';
import {Link} from 'react-router-dom'

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState('');

  const inputHandler = (e) => {
    setInput(e.target.value);
  };

  const searchHandler = (e) => {
    e.preventDefault();

    if (!Array.isArray(allCoin) || allCoin.length === 0) return;

    const coins = allCoin.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );

    setDisplayCoin(coins);
  };

  useEffect(() => {
    if (Array.isArray(allCoin)) {
      setDisplayCoin(allCoin);
    }
  }, [allCoin]);

  return (
    <div className="home">
      <div className="hero">
        <h1>Largest <br /> Crypto Marketplace</h1>
        <p>
          Welcome to the world's largest cryptocurrency marketplace.
          Signup to explore more about cryptos.
        </p>

        <form onSubmit={searchHandler}>
          <input
            type="text"
            placeholder="Search crypto..."
            required
            value={input}
            onChange={inputHandler}
            list="coinlist"
          />

          <datalist id="coinlist">
            {Array.isArray(allCoin) &&
              allCoin.map((item, index) => (
                <option key={index} value={item.name} />
              ))
            }
          </datalist>

          <button type="submit">Search</button>
        </form>
      </div>

      <div className="crypto-table">
        <div className="table-layout table-header">
          <p>#</p>
          <p>Coins</p>
          <p style={{ textAlign: "center" }}>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className="market-cap">Market Cap</p>
        </div>

        {Array.isArray(displayCoin) && displayCoin.length > 0 ? (
          
          displayCoin.map((item) => (
            <Link to={`/coin/${item.id}`} className="table-layout" key={item.id}>
              <p>{item.market_cap_rank}</p>

              <div className="coin-info">
                <img src={item.image} alt={item.name} />
                <p>{item.name} - {item.symbol?.toUpperCase()}</p>
              </div>

              <p>
                {currency?.symbol} {item.current_price?.toLocaleString()}
              </p>

              <p
                className={
                  item.price_change_percentage_24h > 0 ? "green" : "red"
                }
              >
                {Math.floor(item.price_change_percentage_24h * 100) / 100}%
              </p>

              <p className="market-cap">
                {currency?.symbol} {item.market_cap?.toLocaleString()}
              </p>
            </Link>
          ))
        ) : (
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            {Array.isArray(allCoin) && allCoin.length === 0
              ? "Loading or API error..."
              : "No coins found"}
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
