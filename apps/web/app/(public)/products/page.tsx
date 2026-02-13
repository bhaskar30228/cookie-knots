"use client";
import { useProducts } from '@/features/product/hooks';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function ProductList() {
    const [page, setPage] = useState(1);
    const limit = 10;
    const { data, isLoading } = useProducts({ page, limit });
    console.log(data.products,"abcdakfagag")

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#FFF5F5]">
                <div className="animate-pulse text-red-400 font-medium">Stitching your products...</div>
            </div>
        );
    }

    return (
        <section className="w-full min-h-screen bg-[#FFF5F5]">
            <div 
                style={{ 
                    padding: '80px 5% 40px 5%', // Responsive-ish manual padding
                    maxWidth: '1400px', 
                    margin: '0 auto' 
                }}
            >
                {/* Header Section */}
                <header className="mb-16 border-l-4 border-red-400 pl-6">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-800 tracking-tight">
                        Our Products
                    </h1>
                    <p className="text-xl text-gray-500 mt-4 max-w-2xl font-light italic">
                        Unique, handcrafted crochet pieces made with patience and care.
                    </p>
                </header>

                {/* Products Grid */}
                {data?.products && data.products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        {data.products.map((product: any) => (
                            <Link href={`/products/${product.slug}`} key={product.id} className="group">
                                <div className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-red-50 hover:-translate-y-2">
                                    
                                    {/* Image Container with Soft Shadow */}
                                    <div className="relative aspect-[4/5] mb-6 rounded-[1.5rem] overflow-hidden bg-gray-100 shadow-inner">
                                        {product.images?.[0] ? (
                                            <Image
                                                src={product.images[0].url}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-300 italic">
                                                Coming Soon
                                            </div>
                                        )}
                                        {/* Status Badge */}
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] font-bold tracking-widest text-gray-800 uppercase shadow-sm">
                                            {product.stock?.quantity > 0 ? 'In Stock' : 'Pre-Order'}
                                        </div>
                                    </div>
                                    
                                    {/* Content Section */}
                                    <div className="px-2 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[11px] font-bold text-red-300 uppercase tracking-[0.2em]">
                                                {product.category?.name || 'Handmade'}
                                            </span>
                                            <span className="text-lg font-black text-gray-800">
                                                ₹{(product.price ).toFixed(2)}
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-400 transition-colors duration-300 leading-tight mb-3">
                                            {product.name}
                                        </h3>
                                        
                                        <p className="text-sm text-gray-500 line-clamp-2 font-light leading-relaxed mb-6">
                                            {product.description}
                                        </p>
                                        
                                        {/* Interaction Bar */}
                                        <div className="mt-auto pt-4 flex items-center border-t border-gray-50">
                                            <span className="text-xs font-bold text-gray-400 group-hover:text-red-400 transition-colors uppercase tracking-widest">
                                                View Details
                                            </span>
                                            <div className="ml-auto w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-red-400 group-hover:text-white transition-all duration-300 shadow-sm">
                                                <span className="text-lg">→</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white/50 rounded-[3rem] border-2 border-dashed border-red-100">
                        <h3 className="text-2xl font-serif text-gray-400">Our needles are busy...</h3>
                        <p className="text-gray-400 mt-2">New pieces coming very soon.</p>
                    </div>
                )}

                {/* Simple, Elegant Pagination */}
                <div className="mt-24 flex justify-center items-center space-x-8">
                    <button 
                        onClick={() => setPage(p => Math.max(1, p - 1))} 
                        disabled={page === 1}
                        className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-red-400 disabled:opacity-20 transition-colors"
                    >
                        Prev
                    </button>
                    <div className="w-10 h-10 rounded-full bg-red-400 text-white flex items-center justify-center font-bold shadow-lg shadow-red-200">
                        {page}
                    </div>
                    <button 
                        onClick={() => setPage(p => p + 1)} 
                        disabled={data?.products.length < limit}
                        className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-red-400 disabled:opacity-20 transition-colors"
                    >
                        Next
                    </button>
                </div>
            </div>
        </section>
    );
}