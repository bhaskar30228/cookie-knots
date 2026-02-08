// app/admin/layout.tsx
import AdminGuard from "@/components/admin/AdminGuard";
import AdminSidebar from "@/components/admin/Sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar - Fixed width, no gap */}
        <AdminSidebar />
        
        {/* Main Content Area - with left border creating visual gap */}
        <main className="flex-1 border-l border-gray-200">
          {children}
        </main>
      </div>
    </AdminGuard>
  );
}