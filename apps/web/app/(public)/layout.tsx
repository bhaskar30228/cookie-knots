import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Footer from "@/components/Footer";
import Navbar from "@/components/Narbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar />
      <main className="pt-[96px]">
        <ProtectedRoute>
        {children}
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}
