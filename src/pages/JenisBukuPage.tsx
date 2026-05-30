import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

type JenisBuku = {
  id: string;
  jenis_buku: string;
  deskripsi: string;
  updated_at?: string;
};

export default function JenisBukuPage() {
  const [data, setData] = useState<JenisBuku[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [id, setId] = useState("");
  const [jenisBuku, setJenisBuku] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  async function getJenisBuku() {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get("/admin/buku/jenbuk");
      const result = response.data?.data || [];

      setData(Array.isArray(result) ? result : []);
    } catch (err: any) {
      console.log("GET JENIS BUKU ERROR:", err.response?.data || err);
      setError(
        err.response?.data?.msg ||
          "Gagal mengambil data jenis buku."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (isEdit) {
        await axiosInstance.put("/admin/buku/jenbuk/update", {
          id,
          jenis_buku: jenisBuku,
          deskripsi,
        });
      } else {
        await axiosInstance.post("/admin/buku/jenbuk/create", {
          jenis_buku: jenisBuku,
          deskripsi,
        });
      }

      resetForm();
      getJenisBuku();
    } catch (err: any) {
      console.log("SAVE JENIS BUKU ERROR:", err.response?.data || err);
      setError(
        err.response?.data?.msg ||
          "Gagal menyimpan data jenis buku."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(selectedId: string) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus jenis buku ini?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      setError("");

      await axiosInstance.delete("/admin/buku/jenbuk/delete", {
        data: {
          id: selectedId,
        },
      });

      getJenisBuku();
    } catch (err: any) {
      console.log("DELETE JENIS BUKU ERROR:", err.response?.data || err);
      setError(
        err.response?.data?.msg ||
          "Gagal menghapus data jenis buku."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(item: JenisBuku) {
    setId(item.id);
    setJenisBuku(item.jenis_buku);
    setDeskripsi(item.deskripsi || "");
    setIsEdit(true);
  }

  function resetForm() {
    setId("");
    setJenisBuku("");
    setDeskripsi("");
    setIsEdit(false);
  }

  useEffect(() => {
    getJenisBuku();
  }, []);

  return (
    <div>
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Jenis Buku
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Halaman untuk menambah, mengubah, menampilkan, dan menghapus data jenis buku.
        </p>

        {error && (
          <div className="mt-4 bg-red-50 text-red-600 rounded-lg p-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Jenis Buku
            </label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              value={jenisBuku}
              onChange={(e) => setJenisBuku(e.target.value)}
              placeholder="Contoh: Fiksi Ilmiah"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Deskripsi
            </label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Deskripsi jenis buku"
              required
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-slate-900 text-white px-4 py-2 rounded-lg disabled:opacity-60"
            >
              {isEdit ? "Update" : "Tambah"}
            </button>

            {isEdit && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg"
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="font-bold text-slate-800">
            Daftar Jenis Buku
          </h3>
        </div>

        {loading && (
          <div className="p-6 text-slate-500">
            Memuat data...
          </div>
        )}

        {!loading && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="text-left p-4">Jenis Buku</th>
                  <th className="text-left p-4">Deskripsi</th>
                  <th className="text-left p-4">Update</th>
                  <th className="text-left p-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="border-t hover:bg-slate-50">
                    <td className="p-4 font-medium text-slate-800">
                      {item.jenis_buku}
                    </td>
                    <td className="p-4">
                      {item.deskripsi || "-"}
                    </td>
                    <td className="p-4">
                      {item.updated_at
                        ? new Date(item.updated_at).toLocaleDateString("id-ID")
                        : "-"}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-yellow-600 mr-3"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}

                {data.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-500">
                      Data jenis buku belum tersedia.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}