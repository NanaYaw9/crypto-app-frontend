import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/auth/profile");
      setUser(res.data.user);
    } catch (err) {
      // Not authenticated, redirect to signin
      navigate("/signin");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      navigate("/signin");
    } catch (err) {
      navigate("/signin");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-[16px] text-[#596273]">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[600px]">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[28px] font-semibold text-[#0a0b0d]">My Profile</h1>
          <button
            onClick={handleLogout}
            className="rounded-full border border-[#d1d9e6] px-5 py-2 text-[14px] font-semibold text-[#596273] transition-colors hover:bg-[#f7f9fc]"
          >
            Log out
          </button>
        </div>

        {/* Profile card */}
        <div className="mt-8 rounded-2xl border border-[#e8edf4] bg-[#f7f9fc] p-8">

          {/* Avatar */}
          <div className="flex items-center gap-5">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[#1652f0] text-[24px] font-bold text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-[20px] font-semibold text-[#0a0b0d]">{user?.name}</p>
              <p className="text-[14px] text-[#596273]">Crypto App Member</p>
            </div>
          </div>

          {/* Info */}
          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-[#e8edf4] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9fadc0]">Full Name</p>
              <p className="mt-1 text-[16px] font-medium text-[#0a0b0d]">{user?.name}</p>
            </div>

            <div className="rounded-xl border border-[#e8edf4] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9fadc0]">Email Address</p>
              <p className="mt-1 text-[16px] font-medium text-[#0a0b0d]">{user?.email}</p>
            </div>

            <div className="rounded-xl border border-[#e8edf4] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9fadc0]">Member Since</p>
              <p className="mt-1 text-[16px] font-medium text-[#0a0b0d]">
                {new Date(user?.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;