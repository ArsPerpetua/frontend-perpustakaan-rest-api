import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import type { Buku } from "../types/buku";

export default function BukuPage() {
  const [data, setData] = useState<Buku[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getBuku() {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get("/buku");

      const result =
        response.data?.data?.data ||
        response.data?.data ||
        response.data ||
        [];

      setData(Array.isArray(result) ? result : []);
    } catch {
      setError("Gagal mengambil data buku. Pastikan backend API berjalan.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBuku();
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      `${item.judul_buku} ${item.isbn} ${item.rak_buku}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Data Buku
          </h2>
          <p className="text-sm text-slate-500">
            Data buku dari endpoint GET /buku.
          </p>
        </div>

        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg">
          Tambah Buku
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow p-4 mb-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            className="w-full border rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
            placeholder="Cari judul, ISBN, atau rak buku..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading && (
        <div className="bg-white rounded-2xl shadow p-6 text-slate-500">
          Memuat data buku...
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 rounded-2xl p-4">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="text-left p-4">Judul</th>
                  <th className="text-left p-4">ISBN</th>
                  <th className="text-left p-4">Tahun</th>
                  <th className="text-left p-4">Stok</th>
                  <th className="text-left p-4">Rak</th>
                  <th className="text-left p-4">Kondisi</th>
                  <th className="text-left p-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.map((item) => (
                  <tr
                    key={item.id_buku || item.id}
                    className="border-t hover:bg-slate-50"
                  >
                    <td className="p-4 font-medium text-slate-800">
                      {item.judul_buku || "-"}
                    </td>
                    <td className="p-4">{item.isbn || "-"}</td>
                    <td className="p-4">{item.tahun_terbit || "-"}</td>
                    <td className="p-4">{item.stok_buku ?? "-"}</td>
                    <td className="p-4">{item.rak_buku || "-"}</td>
                    <td className="p-4">{item.kondisi_buku || "-"}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="text-blue-600">Detail</button>
                        <button className="text-yellow-600">Edit</button>
                        <button className="text-red-600">Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredData.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-6 text-center text-slate-500"
                    >
                      Data buku tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}