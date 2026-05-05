import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api.js";

function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#141414] px-4 py-10 text-white">
      <Link to="/" aria-label="Coinbase home" className="absolute left-6 top-6 text-white sm:left-8 sm:top-8">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" className="h-10 w-10" fill="currentColor">
          <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
        </svg>
      </Link>

      <div className="w-full max-w-[500px]">
        <h1 className="mx-auto w-[82%] text-left text-2xl font-medium tracking-tight sm:text-3xl">
  Create your account
</h1>

<div className="mx-auto mt-4 w-[82%] rounded-lg bg-amber-900/10 border border-amber-900/20 px-4 py-2">
  <p className="text-center text-[13px] text-amber-200">
    ⚠️ Demo app – do not use your real password or personal information
  </p>
</div>

        {error && (
          <p className="mt-4 mx-auto w-[82%] text-sm text-red-400">{error}</p>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label htmlFor="name" className="block w-[82%] mx-auto text-sm font-medium text-gray-300">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="block w-[82%] rounded-xl border border-white/15 bg-[#181818] px-6 py-4 text-base text-gray-100 placeholder:text-gray-500 outline-none transition-colors focus:border-[#2f61e8] mx-auto"
          />
          <label htmlFor="email" className="block w-[82%] mx-auto text-sm font-medium text-gray-300">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="block w-[82%] rounded-xl border border-white/15 bg-[#181818] px-6 py-4 text-base text-gray-100 placeholder:text-gray-500 outline-none transition-colors focus:border-[#2f61e8] mx-auto"
          />
          <label htmlFor="password" className="block w-[82%] mx-auto text-sm font-medium text-gray-300">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="block w-[82%] rounded-xl border border-white/15 bg-[#181818] px-6 py-4 text-base text-gray-100 placeholder:text-gray-500 outline-none transition-colors focus:border-[#2f61e8] mx-auto"
          />
          <button
            type="submit"
            disabled={loading}
            className="block w-[82%] rounded-full bg-[#1652f0] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df] disabled:opacity-60 mx-auto"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-base text-gray-300">
          Already have an account?{" "}
          <Link to="/signin" className="font-semibold text-[#2f61e8] hover:text-[#5f86f0]">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default SignUp;