// src/app/admin/layout.tsx
import AdminGuard from "@/components/admin/AdminGuard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen">
        {/* Main Content Area */}
        <main className="flex-1 bg-gray-50 p-8">
          {children}
        </main>
      </div>
    </AdminGuard>
  );
}