import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";

function SparklineChart({ positive }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const x = (i / 9) * 80;
    const y = 16 + (Math.random() - 0.5) * 20;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={80} height={32} viewBox="0 0 80 32">
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#098551" : "#e03137"}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Explore() {
  const navigate = useNavigate();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    price: "",
    image: "",
    change24h: "",
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAssets();
  }, [activeTab]);

  const fetchAssets = async () => {
    setLoading(true);
    try {
      let endpoint = "/crypto";
      if (activeTab === "gainers") endpoint = "/crypto/gainers";
      if (activeTab === "new") endpoint = "/crypto/new";
      const res = await api.get(endpoint);
      setAssets(res.data.cryptos);
    } catch (e) {
      setAssets([]);
    }
    setLoading(false);
  };

  const handleAddCrypto = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");
    setFormLoading(true);
    try {
      await api.post("/crypto", {
        name: formData.name,
        symbol: formData.symbol,
        price: parseFloat(formData.price),
        image: formData.image,
        change24h: parseFloat(formData.change24h),
      });
      setFormSuccess("Cryptocurrency added successfully!");
      setFormData({ name: "", symbol: "", price: "", image: "", change24h: "" });
      fetchAssets();
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to add cryptocurrency");
    }
    setFormLoading(false);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1220px]">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[28px] font-semibold text-[#0a0b0d] lg:text-[32px]">Explore crypto</h1>
            <p className="mt-1 text-[13px] text-[#596273]">{assets.length} assets available</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative max-w-[320px] w-full">
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a93a3]" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search for an asset"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-full rounded-full border border-[#d1d9e6] bg-[#f7f9fc] pl-9 pr-4 text-[14px] text-[#0a0b0d] outline-none focus:border-[#1652f0]"
              />
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="rounded-full bg-[#1652f0] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#0c46df]"
            >
              + Add Crypto
            </button>
          </div>
        </div>

        {/* Add Crypto Form */}
        {showAddForm && (
          <div className="mt-6 rounded-2xl border border-[#e8edf4] bg-[#f7f9fc] p-6">
            <h2 className="text-[17px] font-semibold text-[#0a0b0d]">Add New Cryptocurrency</h2>
            {formError && <p className="mt-2 text-[13px] text-red-500">{formError}</p>}
            {formSuccess && <p className="mt-2 text-[13px] text-green-600">{formSuccess}</p>}
            <form onSubmit={handleAddCrypto} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Name", key: "name", placeholder: "Bitcoin" },
                { label: "Symbol", key: "symbol", placeholder: "BTC" },
                { label: "Price (USD)", key: "price", placeholder: "68000" },
                { label: "Image URL", key: "image", placeholder: "https://..." },
                { label: "24h Change (%)", key: "change24h", placeholder: "2.5" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-[12px] font-medium text-[#596273]">{field.label}</label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={formData[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    required
                    className="mt-1 h-10 w-full rounded-xl border border-[#d1d9e6] px-3 text-[14px] text-[#0a0b0d] outline-none focus:border-[#1652f0]"
                  />
                </div>
              ))}
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="h-10 w-full rounded-xl bg-[#1652f0] text-[14px] font-semibold text-white hover:bg-[#0c46df] disabled:opacity-60"
                >
                  {formLoading ? "Adding..." : "Add Cryptocurrency"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex gap-2">
          {[
            { label: "Tradable", value: "all" },
            { label: "Top gainers", value: "gainers" },
            { label: "New on Coinbase", value: "new" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                activeTab === tab.value
                  ? "bg-[#0a0b0d] text-white"
                  : "border border-[#d1d9e6] text-[#596273] hover:bg-[#f7f9fc]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table header */}
        <div className="mt-4 grid grid-cols-[2fr_1fr_1fr_1fr_auto] items-center gap-4 border-b border-[#e8edf4] px-3 pb-2 text-[12px] font-semibold text-[#596273]">
          <span>Asset</span>
          <span className="text-right">Price</span>
          <span className="text-center">Chart</span>
          <span className="text-right">24h Change</span>
          <span className="text-right pr-1">Actions</span>
        </div>

        {/* Rows */}
        {loading ? (
          <div className="py-16 text-center text-[14px] text-[#596273]">Loading assets...</div>
        ) : assets.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[14px] text-[#596273]">No cryptocurrencies found.</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 rounded-full bg-[#1652f0] px-6 py-2 text-[14px] font-semibold text-white"
            >
              Add your first crypto
            </button>
          </div>
        ) : (
          <ul>
            {assets
              .filter((asset) =>
                asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((asset) => {
                const positive = asset.change24h >= 0;
                return (
                  <li
                    key={asset._id}
                    onClick={() => navigate(`/assets/${asset.symbol}`)}
                    className="grid cursor-pointer grid-cols-[2fr_1fr_1fr_1fr_auto] items-center gap-4 border-b border-[#f0f3f9] px-3 py-3.5 transition-colors hover:bg-[#f7f9fc]"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={asset.image}
                        alt={asset.name}
                        className="h-8 w-8 rounded-full"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/32"; }}
                      />
                      <div>
                        <p className="text-[14px] font-semibold text-[#0a0b0d]">{asset.name}</p>
                        <p className="text-[12px] text-[#596273]">{asset.symbol}</p>
                      </div>
                    </div>
                    <p className="text-right text-[14px] font-medium text-[#0a0b0d]">
                      ${asset.price.toLocaleString()}
                    </p>
                    <div className="flex justify-center">
                      <SparklineChart positive={positive} />
                    </div>
                    <p className={`text-right text-[13px] font-semibold ${positive ? "text-[#098551]" : "text-[#e03137]"}`}>
                      {positive ? "+" : ""}{asset.change24h}%
                    </p>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); navigate(`/assets/${asset.symbol}`); }}
                      className="rounded-full bg-[#1652f0] px-4 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0c46df]"
                    >
                      Trade
                    </button>
                  </li>
                );
              })}
          </ul>
        )}

        {/* CTA Banner */}
        <div className="mt-10 flex items-center justify-between rounded-2xl bg-[#1652f0] px-8 py-6">
          <div>
            <p className="text-[17px] font-semibold text-white">
              Create an account to trade crypto. It&apos;s quick, easy, and secure.
            </p>
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="mt-4 flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1652f0] transition-colors hover:bg-[#e8eef9]"
            >
              Start Trading →
            </button>
          </div>
          <div className="hidden lg:block text-6xl">📊</div>
        </div>

      </div>
    </div>
  );
}

export default Explore;