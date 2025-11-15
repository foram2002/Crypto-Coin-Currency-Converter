import { createContext, useState, useEffect } from 'react';

export const CoinContext = createContext();

export const CoinProvider = ({ children }) => {
  const [allCoin, setAllCoin] = useState([]);
  const [currency, setCurrency] = useState({ name: 'usd', symbol: '$' });
  const [supportedCurrencies, setSupportedCurrencies] = useState(['USD', 'EUR', 'INR']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSupportedCurrencies = async () => {
    const url = 'https://api.coingecko.com/api/v3/simple/supported_vs_currencies';
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch supported currencies");

      const data = await response.json();
      if (Array.isArray(data)) {
        const topCurrencies = ['usd', 'eur', 'inr', 'gbp', 'aud'].filter(cur =>
          data.includes(cur.toLowerCase())
        );
        const finalCurrencies = [...new Set([...topCurrencies])].slice(0, 5);
        setSupportedCurrencies(finalCurrencies.map(cur => cur.toUpperCase()));
      }
    } catch {
      setSupportedCurrencies(['USD', 'EUR', 'INR']);
    }
  };

  const fetchAllCoin = async () => {
    const vsCurrency = currency.name.toLowerCase();
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${vsCurrency}&order=market_cap_desc&per_page=10&page=1&sparkline=false`;
    
    setLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please wait a moment and try again.');
        }
        if (response.status === 401) {
          throw new Error('API access issue. Please check your connection.');
        }
        throw new Error(`API Error ${response.status}`);
      }
      
      const data = await response.json();

      if (Array.isArray(data)) {
        setAllCoin(data);
      } else {
        setAllCoin([]);
        throw new Error('Invalid data format received from API');
      }
    } catch (error) {
      console.error("Error fetching coin data:", error);
      setError(error.message);
      setAllCoin(getDemoData());
    } finally {
      setLoading(false);
    }
  };

  const getDemoData = () => {
    return [
      {
        id: 'bitcoin',
        symbol: 'btc',
        name: 'Bitcoin',
        image: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
        current_price: 45000,
        market_cap: 882000000000,
        market_cap_rank: 1,
        price_change_percentage_24h: 2.5
      },
      {
        id: 'ethereum',
        symbol: 'eth',
        name: 'Ethereum',
        image: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
        current_price: 2500,
        market_cap: 300000000000,
        market_cap_rank: 2,
        price_change_percentage_24h: 1.8
      }
    ];
  };

  const setCurrencyAndSymbol = (newCurrencyName) => {
    let symbol = "$";
    const lowerCaseName = newCurrencyName.toLowerCase();

    if (lowerCaseName === "inr") symbol = "₹";
    else if (lowerCaseName === "eur") symbol = "€";
    else if (lowerCaseName === "gbp") symbol = "£";
    else if (lowerCaseName === "jpy") symbol = "¥";

    setCurrency({ name: lowerCaseName, symbol });
  };

  useEffect(() => {
    fetchSupportedCurrencies();
  }, []);

  useEffect(() => {
    fetchAllCoin();
  }, [currency]);

  return (
    <CoinContext.Provider
      value={{
        allCoin,
        setAllCoin,
        currency,
        setCurrency: setCurrencyAndSymbol,
        supportedCurrencies,
        loading,
        error,
        refetchData: fetchAllCoin
      }}
    >
      {children}
    </CoinContext.Provider>
  );
};