import {
  BookOpen,
  ClipboardList,
  WalletCards,
  Users,
} from "lucide-react";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Buku" value="-" icon={BookOpen} />
        <StatCard title="Peminjaman" value="-" icon={ClipboardList} />
        <StatCard title="Denda" value="-" icon={WalletCards} />
        <StatCard title="Anggota" value="-" icon={Users} />
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mt-6">
        <h3 className="font-bold text-slate-800 mb-2">
          Tentang Aplikasi
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed">
          Aplikasi ini merupakan frontend untuk REST API sistem informasi
          perpustakaan. Fitur yang disediakan meliputi login admin,
          manajemen buku, jenis buku, penulis, penerbit, peminjaman,
          dan denda.
        </p>
      </div>
    </div>
  );
}