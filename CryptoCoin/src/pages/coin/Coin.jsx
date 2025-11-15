import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CoinContext } from "../../context/CoinContext";
import "./Coin.css";
import LineChart from "../../components/LineChart/LineChart";

const Coin = () => {
  const { coinId } = useParams();
  const { currency } = useContext(CoinContext);

  const [coinData, setCoinData] = useState(null);
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);

  const coinUrl = `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
  const historyUrl = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=7`;

  const fetchData = async () => {
    try {
      setLoading(true);

      const [coinRes, historyRes] = await Promise.all([
        fetch(coinUrl).then((res) => res.json()),
        fetch(historyUrl).then((res) => res.json()),
      ]);

      setCoinData(coinRes);
      setHistory(historyRes);
    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [coinId, currency]);

  if (loading || !coinData || !history) {
    return (
      <div className="spinner">
        <div className="spin"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="coin">
      <div className="coin-name">
        <img src={coinData.image.large} alt={coinData.name} />
        <p>
          <b>{coinData.name} ({coinData.symbol.toUpperCase()})</b>
        </p>
      </div>

      <div className="coin-chart">
        <LineChart historyData={history} currency={currency} />
      </div>

      <div className="coin-details">
        <h3>Current Price</h3>
        <p>
          {currency.symbol}
          {coinData.market_data.current_price[currency.name].toLocaleString()}
        </p>

        <h3>Market Cap</h3>
        <p>
          {currency.symbol}
          {coinData.market_data.market_cap[currency.name].toLocaleString()}
        </p>

        <h3>24h Change</h3>
        <p>
          {coinData.market_data.price_change_percentage_24h.toFixed(2)}%
        </p>

        <h3>Description</h3>
        <p
          dangerouslySetInnerHTML={{ __html: coinData.description.en.split(".")[0] + "." }}
        />
      </div>
    </div>
  );
};

export default Coin;
