"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { data: auth, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const user = auth?.user?.user;

  console.log(user)

  useEffect(() => {
    if (isLoading) return;
    if (!isLoading && !auth) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (user && user.role !== "ADMIN") {
      router.replace("/");
    }
  }, [user, isLoading, router, pathname, auth]);
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Checking permissions...</p>
      </div>
    );
  }
  if (!user || user?.role !== "ADMIN") {
    return null; 
  }

  return <>{children}</>;
}