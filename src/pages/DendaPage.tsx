export default function DendaPage() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold text-slate-800">
        Denda
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Halaman ini digunakan untuk mengelola data denda keterlambatan.
      </p>

      <div className="mt-4 border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-4">ID Peminjaman</th>
              <th className="text-left p-4">ID Anggota</th>
              <th className="text-left p-4">Tanggal Kembali</th>
              <th className="text-left p-4">Jumlah Denda</th>
              <th className="text-left p-4">Aksi</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-4">PMJ-001</td>
              <td className="p-4">AGT-001</td>
              <td className="p-4">2026-05-19</td>
              <td className="p-4">Rp5.000</td>
              <td className="p-4">
                <button className="text-yellow-600 mr-3">Edit</button>
                <button className="text-red-600">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}