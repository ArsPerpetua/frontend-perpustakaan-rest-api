export default function PenerbitPage() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold text-slate-800">
        Penerbit
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Halaman ini digunakan untuk mengelola data penerbit buku.
      </p>

      <div className="mt-4 border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-4">Nama Penerbit</th>
              <th className="text-left p-4">Alamat</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Aksi</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-4">Penerbit 1</td>
              <td className="p-4">Kota 1</td>
              <td className="p-4">publisher1@test.com</td>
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