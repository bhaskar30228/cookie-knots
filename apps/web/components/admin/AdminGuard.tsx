"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const {data: auth, isLoading} = useAuth();
    console.log("AdminGuard auth data:", auth);
    const router = useRouter();
    useEffect(() => {
        if (!isLoading && (!auth || !auth.user || !auth.user.role?.includes('ADMIN'))) {
            console.log("Redirecting to login, user is not admin or not authenticated");
            if(!auth || !auth.user) {
            router.replace("/login");
            } else {
                router.replace("/"); // Redirect non-admin users to home or appropriate page
            } 
        }
    }, [auth, isLoading, router]);

    if (isLoading || !auth || !auth.user || !auth.user.role?.includes('ADMIN')) {
        return <p>Verifying Admin Permissions...</p>;
    }
    return <>{children}</>;
}