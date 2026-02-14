// app/(public)/layout.tsx
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Footer from "@/components/Footer";
import Navbar from "@/components/Narbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF7]">
      <Navbar />
      
      {/* 1. Removed the 'border-l' and 'min-h-screen' from here 
          2. Removed 'mx-20' which was forcing the gap on the left
      */}
      <main className="flex-1 w-full">
        <ProtectedRoute>
          {/* This container ensures content doesn't hit the edges 
              and stays centered on large screens 
          */}
          <div className="w-full">
            {children}
          </div>
        </ProtectedRoute>
      </main>

      <Footer />
    </div>
  );
}