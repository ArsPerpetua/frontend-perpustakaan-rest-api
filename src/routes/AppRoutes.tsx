import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import BukuPage from "../pages/BukuPage";
import JenisBukuPage from "../pages/JenisBukuPage";
import PenulisPage from "../pages/PenulisPage";
import PenerbitPage from "../pages/PenerbitPage";
import PeminjamanPage from "../pages/PeminjamanPage";
import DendaPage from "../pages/DendaPage";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/buku" element={<BukuPage />} />
          <Route path="/jenis-buku" element={<JenisBukuPage />} />
          <Route path="/penulis" element={<PenulisPage />} />
          <Route path="/penerbit" element={<PenerbitPage />} />
          <Route path="/peminjaman" element={<PeminjamanPage />} />
          <Route path="/denda" element={<DendaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}