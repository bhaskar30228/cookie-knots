"use client";
import { useProducts } from '@/features/product/hooks';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function ProductList() {
    const [page, setPage] = useState(1);
    const limit = 12;
    const { data, isLoading } = useProducts({ page, limit });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#FDFBF7]">
                <div className="text-center">
                    <div className="inline-block w-16 h-16 border-4 border-[#D4896C] border-t-transparent rounded-full animate-spin mb-6"></div>
                    <p className="text-[#3A3A3A] font-semibold text-lg">
                        Crafting your collection...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <section className="w-full bg-[#FDFBF7] relative overflow-hidden min-h-screen">
            {/* Decorative Background Elements */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#D4896C]/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-40 -left-20 w-80 h-80 bg-[#9CAF88]/5 rounded-full blur-3xl pointer-events-none"></div>

            {/* Main Content Container */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-32 pb-24 relative z-10">
                
                {/* Header Section */}
                <header className="text-center mb-16 md:mb-24">
                    <div className="inline-flex items-center gap-2 bg-white border border-[#D4896C]/20 text-[#D4896C] px-6 py-2 rounded-full mb-8 shadow-sm">
                        <span className="text-lg">🧶</span>
                        <span className="text-xs font-bold tracking-[0.2em] uppercase">Handcrafted Collection</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold text-[#3A3A3A] mb-8 font-serif">
                        Our Products
                    </h1>
                    
                    <p className="text-lg md:text-xl text-[#3A3A3A]/70 max-w-2xl mx-auto leading-relaxed">
                        Each piece is lovingly handcrafted with premium yarn, patience, and attention to detail.
                    </p>
                </header>

                {/* Products Grid - Improved Spacing */}
                {data?.products && data.products.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                            {data.products.map((product: any) => (
                                <Link 
                                    href={`/products/${product.slug}`} 
                                    key={product.id} 
                                    className="group block"
                                >
                                    <div className="bg-white rounded-[2rem] overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col hover:-translate-y-3">
                                        
                                        {/* Image Container */}
                                        <div className="aspect-[4/5] relative overflow-hidden bg-[#F9F7F2]">
                                            {product.images?.[0] ? (
                                                <Image
                                                    src={product.images[0].url}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="text-4xl opacity-20">🧶</span>
                                                </div>
                                            )}

                                            {/* Out of Stock Overlay */}
                                            {(!product.stock || product.stock.quantity === 0) && (
                                                <div className="absolute inset-0 bg-[#3A3A3A]/60 backdrop-blur-[2px] flex items-center justify-center">
                                                    <span className="text-white font-bold px-4 py-2 border-2 border-white rounded-full">
                                                        Out of Stock
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-8 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="text-[10px] font-black text-[#D4896C] uppercase tracking-widest">
                                                    {product.category?.name || 'Handmade'}
                                                </span>
                                                <span className="text-xl font-bold text-[#3A3A3A]">
                                                    ₹{(product.price / 100).toFixed(0)}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-bold text-[#3A3A3A] mb-4 group-hover:text-[#D4896C] transition-colors line-clamp-2">
                                                {product.name}
                                            </h3>

                                            <div className="mt-auto pt-6 border-t border-[#F2EFE9] flex items-center justify-between">
                                                <span className="text-xs font-bold text-[#8C7E6A] uppercase tracking-wider">
                                                    Details
                                                </span>
                                                <div className="w-8 h-8 rounded-full bg-[#FDFBF7] border border-[#E8E2D9] flex items-center justify-center group-hover:bg-[#D4896C] group-hover:text-white transition-all">
                                                    →
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination - Centered */}
                        <div className="flex items-center justify-center gap-4 mt-20">
                            <button 
                                onClick={() => setPage(p => Math.max(1, p - 1))} 
                                disabled={page === 1}
                                className="p-4 rounded-full border border-[#E8E2D9] disabled:opacity-30 hover:bg-white transition-all shadow-sm"
                            >
                                ←
                            </button>
                            <span className="w-12 h-12 flex items-center justify-center rounded-full bg-[#D4896C] text-white font-bold">
                                {page}
                            </span>
                            <button 
                                onClick={() => setPage(p => p + 1)} 
                                disabled={data?.products.length < limit}
                                className="p-4 rounded-full border border-[#E8E2D9] disabled:opacity-30 hover:bg-white transition-all shadow-sm"
                            >
                                →
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-[3rem] border border-[#E8E2D9]">
                        <span className="text-6xl block mb-6">🧶</span>
                        <h3 className="text-2xl font-bold text-[#3A3A3A]">Coming Soon</h3>
                        <p className="text-[#8C7E6A]">We are busy knitting new pieces for you.</p>
                    </div>
                )}
            </div>
        </section>
    );
}