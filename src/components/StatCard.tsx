type StatCardProps = {
  title: string;
  value: string | number;
  icon: React.ElementType;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <h2 className="text-3xl font-bold text-slate-800 mt-2">
          {value}
        </h2>
      </div>

      <div className="bg-slate-100 p-3 rounded-xl text-slate-700">
        <Icon size={28} />
      </div>
    </div>
  );
}