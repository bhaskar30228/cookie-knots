// src/app/admin/dashboard/page.tsx
export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <p>This information is for authorized admins only.</p>
        <p className="mt-4 text-gray-600">
          Welcome to the admin panel. Use the sidebar to navigate between different sections.
        </p>
      </div>
    </div>
  );
}