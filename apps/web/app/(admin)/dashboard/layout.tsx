// app/admin/layout.tsx
import AdminGuard from "@/components/admin/AdminGuard";
import AdminSidebar from "@/components/admin/Sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-[#FDFBF7]">
        {/* Sidebar ki width 64 (16rem) hai */}
        <AdminSidebar />
        
        {/* FIX: ml-64 add kiya taaki content sidebar ke peeche na chupe */}
        {/* FIX: w-full aur overflow-hidden taaki screen se bahar na jaye */}
        <main className="flex-1 ml-64 min-h-screen border-l border-[#E8E2D9] overflow-x-hidden">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}