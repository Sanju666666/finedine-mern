import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import MenuPage from "./pages/MenuPage";
import Contact from "./pages/Contact";
import AdminReservations from "./pages/AdminReservations";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminLogin from "./pages/AdminLogin";





function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/menu" element={<MenuPage />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/admin/reservations" element={<AdminReservations />} />
  <Route
  path="/admin/reservations"
  element={
    <AdminProtectedRoute>
      <AdminReservations />
    </AdminProtectedRoute>
  }
/>
<Route path="/admin/login" element={<AdminLogin />} />


</Routes>
    </BrowserRouter>
  );
}

export default App;
