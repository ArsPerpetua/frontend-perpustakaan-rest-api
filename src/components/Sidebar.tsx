import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Tags,
  Users,
  Building2,
  ClipboardList,
  WalletCards,
  LogOut,
  Library,
} from "lucide-react";

const menus = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Buku",
    path: "/buku",
    icon: BookOpen,
  },
  {
    label: "Jenis Buku",
    path: "/jenis-buku",
    icon: Tags,
  },
  {
    label: "Penulis",
    path: "/penulis",
    icon: Users,
  },
  {
    label: "Penerbit",
    path: "/penerbit",
    icon: Building2,
  },
  {
    label: "Peminjaman",
    path: "/peminjaman",
    icon: ClipboardList,
  },
  {
    label: "Denda",
    path: "/denda",
    icon: WalletCards,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <aside className="hidden md:block w-64 min-h-screen bg-slate-900 text-white p-5">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-white text-slate-900 p-2 rounded-xl">
          <Library size={24} />
        </div>

        <div>
          <h1 className="font-bold text-lg">Perpus App</h1>
          <p className="text-xs text-slate-300">Admin Dashboard</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-white text-slate-900"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {menu.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-8 flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-300 hover:bg-red-500 hover:text-white w-full"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}