export default function DashboardCard({ title, value, description }: {
  title: string;
  value: string | number;
  description: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-3xl font-bold text-indigo-600 my-2">{value}</p>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}