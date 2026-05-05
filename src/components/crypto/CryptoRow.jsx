import { useNavigate } from "react-router-dom";

function CryptoRow({ asset }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/assets/${asset.symbol}`)}
      className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 px-5 py-4 last:border-b-0 transition-colors hover:bg-white/5 sm:grid-cols-[2fr_1fr_1fr_auto] sm:px-6"
    >
      <div className="flex items-center gap-3">
        <img src={asset.icon} alt={asset.name} className="h-9 w-9 rounded-full object-cover" />
        <div>
          <p className="text-[16px] font-semibold text-white">{asset.name}</p>
          <p className="text-[12px] text-white/60">{asset.symbol}</p>
        </div>
      </div>

      <p className="hidden text-[14px] font-medium text-white sm:block">{asset.price}</p>
      <p className={`hidden text-[14px] font-semibold sm:block ${asset.change.startsWith("+") ? "text-[#4ade80]" : "text-[#f87171]"}`}>
        {asset.change}
      </p>
    </div>
  );
}

export default CryptoRow;
