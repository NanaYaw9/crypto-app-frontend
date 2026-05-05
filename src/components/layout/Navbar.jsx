import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api.js";

function Navbar() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await api.get("/auth/profile");
      setIsAuthenticated(true);
      setUserName(res.data.user.name);
    } catch (err) {
      setIsAuthenticated(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#eef1f6] bg-white">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-7 lg:px-8">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" className="h-8 w-8" fill="#1652f0">
            <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
          </svg>
        </Link>

        {/* Nav Links */}
        <div className="hidden items-center gap-8 lg:flex">
          <Link to="/explore" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Cryptocurrencies
          </Link>
          <a href="#" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Individuals
          </a>
          <a href="#" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Businesses
          </a>
          <a href="#" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Institutions
          </a>
          <a href="#" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Developers
          </a>
          <a href="#" className="text-[15px] font-bold text-[#0a0b0d] hover:text-[#1652f0]">
            Company
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-[#f7f9fc]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>
          
          {isAuthenticated ? (
            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-2 rounded-full border border-[#d1d9e6] px-4 py-2 text-[14px] font-semibold text-[#0a0b0d] hover:bg-[#f7f9fc]"
            >
              <div className="grid h-6 w-6 place-items-center rounded-full bg-[#1652f0] text-[12px] font-bold text-white">
                {userName.charAt(0).toUpperCase()}
              </div>
              Profile
            </button>
          ) : (
            <>
              <Link
                to="/signin"
                className="hidden rounded-full px-5 py-2 text-[15px] font-semibold text-[#0a0b0d] hover:bg-[#f7f9fc] sm:block"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-[#1652f0] px-5 py-2 text-[15px] font-semibold text-white hover:bg-[#0c46df]"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;