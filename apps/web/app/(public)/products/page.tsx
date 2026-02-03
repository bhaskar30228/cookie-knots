"use client";
import { useEffect, useState } from 'react';
import { useProducts } from '@/features/product/hooks';
import { useAuth } from '@/features/auth/hooks';
import { useRouter } from 'next/navigation';

export default function ProductList() {
    const router=useRouter()
    const [page, setPage] = useState(1);
    const limit = 10; // Match your backend default
    const {data:auth,isLoading:authLoading}=useAuth()
    const { data, isLoading } = useProducts({ page, limit });
    useEffect(()=>{
        if(!auth){
            router.replace("/login")
        }
    },[auth,router])
    if (authLoading) {
        return <p>Checking authentication...</p>;
    }
    if (isLoading) return <p>Loading...</p>;

    return (
        <div>
            {/* Render your products */}
            <div className="grid grid-cols-3 gap-4">
                {data?.products.map((product: any) => (
                    <div key={product.id} className="border p-4">
                        {product.name}
                    </div>
                ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex gap-4 mt-8">
                <button 
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Previous
                </button>
                
                <span className="py-2">Page {page}</span>

                <button 
                    onClick={() => setPage(p => p + 1)}
                    // Disable if current page has fewer items than the limit
                    disabled={data?.products.length < limit}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}