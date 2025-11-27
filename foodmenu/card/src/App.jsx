import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminSignup from "./pages/AdminSignup.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import UserSignup from "./pages/UserSignup.jsx";
import UserLogin from "./pages/UserLogin.jsx";
import ProductPage from "./pages/ProductPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/signup" element={<AdminSignup />} />

        {/* User */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/" element={<UserSignup />} />

        {/* Shared */}
        <Route path="/products" element={<ProductPage />} />

        {/* Default */}
        <Route path="/dcwe" element={<UserLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

