import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import WarningBanner from "./components/common/WarningBanner";
import DisclaimerFooter from "./components/common/DisclaimerFooter";
import Advanced from "./pages/Advanced";
import AssetDetail from "./pages/AssetDetail";
import Explore from "./pages/Explore";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";

function App() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/signin" || pathname === "/signup";
  const isAdvancedPage = pathname === "/advanced";

  return (
    <div className={`min-h-screen ${isAdvancedPage ? "bg-[#0A0A0A] text-white" : "bg-white text-black"}`}>
      {!isAuthPage && <WarningBanner />}
      {!isAuthPage && <Navbar isDark={isAdvancedPage} />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/assets/:symbol" element={<AssetDetail />} />
          <Route path="/advanced" element={<Advanced />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      {!isAuthPage && <DisclaimerFooter />}
    </div>
  );
}

export default App;
