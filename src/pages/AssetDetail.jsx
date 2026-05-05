import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const COINGECKO_API = "https://api.coingecko.com/api/v3";

// Map symbol to CoinGecko id
const symbolToId = {
  BTC: "bitcoin", ETH: "ethereum", USDT: "tether", BNB: "binancecoin",
  XRP: "ripple", USDC: "usd-coin", SOL: "solana", ADA: "cardano",
  DOGE: "dogecoin", TRX: "tron", DOT: "polkadot", MATIC: "matic-network",
  LTC: "litecoin", AVAX: "avalanche-2", LINK: "chainlink", UNI: "uniswap",
  ATOM: "cosmos", XLM: "stellar", BCH: "bitcoin-cash", ALGO: "algorand",
};

function PriceChart({ prices, positive }) {
  if (!prices || prices.length === 0) return null;
  const vals = prices.map((p) => p[1]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const w = 600, h = 160;
  const points = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 10) - 5;
    return `${x},${y}`;
  }).join(" ");

  const firstX = 0, firstY = h - ((vals[0] - min) / range) * (h - 10) - 5;
  const lastX = w, lastY = h - ((vals[vals.length - 1] - min) / range) * (h - 10) - 5;
  const fillPath = `M${firstX},${firstY} ${points} L${lastX},${h} L${firstX},${h} Z`;
  const color = positive ? "#098551" : "#e03137";
  const fillColor = positive ? "rgba(9,133,81,0.08)" : "rgba(224,49,55,0.08)";

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" preserveAspectRatio="none">
      <path d={fillPath} fill={fillColor} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function AssetDetail() {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState("1");
  const [ghsRate, setGhsRate] = useState(15.6);
  const [tradeAmount, setTradeAmount] = useState("");

  const coinId = symbolToId[symbol?.toUpperCase()] || symbol?.toLowerCase();

  useEffect(() => {
    fetchGhsRate();
  }, []);

  useEffect(() => {
    if (coinId) {
      fetchAsset();
      fetchChart();
    }
  }, [coinId, timeframe]);

  const fetchGhsRate = async () => {
    try {
      const res = await fetch(`${COINGECKO_API}/simple/price?ids=usd-coin&vs_currencies=ghs`);
      const data = await res.json();
      if (data["usd-coin"]?.ghs) setGhsRate(data["usd-coin"].ghs);
    } catch (e) {}
  };

  const fetchAsset = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${COINGECKO_API}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`);
      const data = await res.json();
      setAsset(data);
    } catch (e) {}
    setLoading(false);
  };

  const fetchChart = async () => {
    try {
      const days = timeframe === "1" ? 1 : timeframe === "7" ? 7 : timeframe === "30" ? 30 : timeframe === "365" ? 365 : "max";
      const res = await fetch(`${COINGECKO_API}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`);
      const data = await res.json();
      setChartData(data.prices || []);
    } catch (e) {}
  };

  const fmt = (usd) => {
    if (!usd) return "—";
    const ghs = usd * ghsRate;
    if (ghs >= 1e12) return `GHS ${(ghs / 1e12).toFixed(2)}T`;
    if (ghs >= 1e9) return `GHS ${(ghs / 1e9).toFixed(2)}B`;
    if (ghs >= 1e6) return `GHS ${(ghs / 1e6).toFixed(2)}M`;
    return `GHS ${ghs.toLocaleString("en-GH", { maximumFractionDigits: 2 })}`;
  };

  const timeframes = [
    { label: "1H", value: "0.04" },
    { label: "1D", value: "1" },
    { label: "1W", value: "7" },
    { label: "1M", value: "30" },
    { label: "1Y", value: "365" },
    { label: "All", value: "max" },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-[16px] text-[#596273]">Loading {symbol}...</p>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-[16px] text-[#596273]">Asset not found: {symbol}</p>
        <button onClick={() => navigate("/explore")} className="rounded-full bg-[#1652f0] px-6 py-2 text-white font-semibold">
          Back to Explore
        </button>
      </div>
    );
  }

  const price = asset.market_data?.current_price?.usd;
  const change24h = asset.market_data?.price_change_percentage_24h;
  const positive = change24h >= 0;

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1220px]">

        {/* Back */}
        <button onClick={() => navigate("/explore")} className="mb-6 flex items-center gap-2 text-[14px] text-[#596273] hover:text-[#0a0b0d]">
          ← Back to Explore
        </button>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">

          {/* Left: chart + info */}
          <div>
            {/* Asset header */}
            <div className="flex items-center gap-4">
              <img src={asset.image?.large} alt={asset.name} className="h-12 w-12 rounded-full" />
              <div>
                <h1 className="text-[26px] font-semibold text-[#0a0b0d]">{asset.name}</h1>
                <p className="text-[14px] text-[#596273]">{symbol?.toUpperCase()}</p>
              </div>
            </div>

            {/* Price */}
            <div className="mt-5">
              <p className="text-[36px] font-semibold text-[#0a0b0d]">{fmt(price)}</p>
              <p className={`mt-1 text-[15px] font-medium ${positive ? "text-[#098551]" : "text-[#e03137]"}`}>
                {positive ? "↗" : "↘"} {Math.abs(change24h?.toFixed(2))}% (24h)
              </p>
            </div>

            {/* Timeframe selector */}
            <div className="mt-5 flex gap-1">
              {timeframes.map((tf) => (
                <button
                  key={tf.label}
                  onClick={() => setTimeframe(tf.value)}
                  className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    timeframe === tf.value
                      ? "bg-[#e8eef9] text-[#1652f0]"
                      : "text-[#596273] hover:bg-[#f7f9fc]"
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>

            {/* Chart */}
            <div className="mt-4 rounded-2xl border border-[#e8edf4] p-4">
              <PriceChart prices={chartData} positive={positive} />
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Market cap", value: fmt(asset.market_data?.market_cap?.usd) },
                { label: "24h volume", value: fmt(asset.market_data?.total_volume?.usd) },
                { label: "Circulating supply", value: asset.market_data?.circulating_supply ? `${(asset.market_data.circulating_supply / 1e6).toFixed(2)}M` : "—" },
                { label: "All-time high", value: fmt(asset.market_data?.ath?.usd) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-[#e8edf4] p-3">
                  <p className="text-[11px] text-[#596273]">{stat.label}</p>
                  <p className="mt-1 text-[14px] font-semibold text-[#0a0b0d]">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            {asset.description?.en && (
              <div className="mt-6">
                <h2 className="text-[17px] font-semibold text-[#0a0b0d]">About {asset.name}</h2>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#596273]" dangerouslySetInnerHTML={{ __html: asset.description.en.split(". ").slice(0, 4).join(". ") + "." }} />
              </div>
            )}
          </div>

          {/* Right: trade panel */}
          <div className="lg:sticky lg:top-[88px] lg:self-start">
            <div className="rounded-2xl border border-[#e8edf4] p-5">
              <h2 className="text-[17px] font-semibold text-[#0a0b0d]">Trade {asset.name}</h2>

              <div className="mt-4">
                <label className="block text-[12px] font-medium text-[#596273]">Amount (GHS)</label>
                <input
                  type="number"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  placeholder="0.00"
                  className="mt-1 h-12 w-full rounded-xl border border-[#d1d9e6] px-4 text-[16px] text-[#0a0b0d] outline-none focus:border-[#1652f0]"
                />
                {tradeAmount && price && (
                  <p className="mt-1.5 text-[12px] text-[#596273]">
                    ≈ {((parseFloat(tradeAmount) / ghsRate) / price).toFixed(8)} {symbol?.toUpperCase()}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="mt-4 w-full rounded-full bg-[#1652f0] py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0c46df]"
              >
                Buy {symbol?.toUpperCase()}
              </button>

              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="mt-2 w-full rounded-full border border-[#d1d9e6] py-3 text-[15px] font-semibold text-[#0a0b0d] transition-colors hover:bg-[#f7f9fc]"
              >
                Sell {symbol?.toUpperCase()}
              </button>

              <div className="mt-4 space-y-2 border-t border-[#f0f3f9] pt-4">
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#596273]">Current price</span>
                  <span className="font-medium text-[#0a0b0d]">{fmt(price)}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#596273]">24h change</span>
                  <span className={`font-medium ${positive ? "text-[#098551]" : "text-[#e03137]"}`}>
                    {positive ? "+" : ""}{change24h?.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#596273]">Market cap rank</span>
                  <span className="font-medium text-[#0a0b0d]">#{asset.market_cap_rank}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetDetail;
