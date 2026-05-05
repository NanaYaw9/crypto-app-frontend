import coinbaseLogo from "../../assets/coinbaseLogoNavigation-4.svg";
import xIcon from "../../assets/x-light.svg";
import linkedinIcon from "../../assets/linkedin-light.svg";
import instagramIcon from "../../assets/instagram-light.svg";
import tiktokIcon from "../../assets/tiktok-light.svg";

const leftColumns = [
  {
    heading: "Company",
    links: [
      "About", "Careers", "Affiliates", "Blog", "Press",
      "Security", "Investors", "Vendors", "Legal & privacy",
      "Cookie policy", "Cookie preferences", "Digital Asset Disclosures",
    ],
  },
  {
    heading: "Learn",
    links: [
      "Explore", "Market statistics", "Coinbase Bytes newsletter",
      "Crypto basics", "Tips & tutorials", "Crypto glossary",
      "Market updates", "What is Bitcoin?", "What is crypto?",
      "What is a blockchain?", "How to set up a crypto wallet?",
      "How to send crypto?", "Taxes",
    ],
  },
  {
    heading: "Support",
    links: [
      "Help center", "Contact us", "Create account", "ID verification",
      "Account information", "Payment methods", "Account access",
      "Supported crypto", "Status",
    ],
  },
];

const rightSections = [
  {
    heading: "Individuals",
    links: ["Buy & sell", "Earn free crypto", "Base App", "Coinbase One", "Debit Card"],
  },
  {
    heading: "Businesses",
    links: ["Asset Listings", "Coinbase Business", "Payments", "Commerce", "Token Manager"],
  },
  {
    heading: "Institutions",
    links: ["Prime", "Staking", "Exchange", "International Exchange", "Derivatives Exchange", "Verified Pools"],
  },
  {
    heading: "Developers",
    links: [
      "Developer Platform", "Base", "Server Wallets", "Embedded Wallets",
      "Base Accounts (Smart Wallets)", "Onramp & Offramp", "x402", "Trade API",
      "Paymaster", "OnchainKit", "Data API", "Verifications", "Node",
      "AgentKit", "Staking", "Faucet", "Exchange API",
      "International Exchange API", "Prime API", "Derivatives API",
    ],
  },
  {
    heading: "Asset prices",
    links: ["Bitcoin price", "Ethereum price", "Solana price", "XRP price"],
  },
  {
    heading: "Stock prices",
    links: ["NVIDIA price", "Apple price", "Microsoft price", "Amazon price"],
  },
];

function LinkSection({ heading, links }) {
  return (
    <div className="mb-6">
      <h3 className="text-[13px] font-semibold text-[#0a0b0d]">{heading}</h3>
      <ul className="mt-2 space-y-1.5">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-[13px] text-[#596273] transition-colors hover:text-[#0a0b0d]">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EighthPageSection() {
  return (
    <footer className="border-t border-[#e8edf4] bg-[#f7f9fc] px-5 py-12 sm:px-7 lg:px-8 lg:py-14">
      <div className="mx-auto w-full max-w-[1220px]">

        {/* Logo */}
        <div className="mb-8">
          <img src={coinbaseLogo} alt="Coinbase" className="h-7 w-auto" />
        </div>

        {/* Two-column layout: left 3 cols, right sections */}
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Left side */}
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-3 sm:gap-8">
            {leftColumns.map((col) => (
              <LinkSection key={col.heading} heading={col.heading} links={col.links} />
            ))}
          </div>

          {/* Right side */}
          <div>
            {rightSections.map((section) => (
              <LinkSection key={section.heading} heading={section.heading} links={section.links} />
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#e8edf4] pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[#596273]">
            © 2026 Coinbase •{" "}
            <a href="#" className="hover:text-[#0a0b0d]">Privacy</a>
            {" "}•{" "}
            <a href="#" className="hover:text-[#0a0b0d]">Terms & Conditions</a>
          </p>

          <div className="flex items-center gap-3">
            {[xIcon, linkedinIcon, instagramIcon, tiktokIcon].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-[#e8edf4]"
              >
                <img src={icon} alt="" className="h-4 w-4 brightness-0" aria-hidden="true" />
              </a>
            ))}
            <span className="ml-2 flex items-center gap-1 text-[13px] text-[#596273]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M3 12h18" />
              </svg>
              Global • English
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default EighthPageSection;
