"use client";
import { useEffect, useState } from 'react';
import { useProducts } from '@/features/product/hooks';
import { useAuth } from '@/features/auth/hooks';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductList() {
    const router = useRouter();
    const [page, setPage] = useState(1);
    const limit = 10;
    const { data: auth, isLoading: authLoading } = useAuth();
    const { data, isLoading } = useProducts({ page, limit });

    useEffect(() => {
        if (!auth) {
            router.replace("/login");
        }
    }, [auth, router]);

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7]">
                <div className="text-center">
                    <div className="inline-block w-16 h-16 border-4 border-[#D4896C] border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-[#3A3A3A] font-quicksand text-lg">Checking authentication...</p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7]">
                <div className="text-center">
                    <div className="inline-block w-16 h-16 border-4 border-[#D4896C] border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-[#3A3A3A] font-quicksand text-lg">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
                
                .font-cormorant {
                    font-family: 'Cormorant Garamond', serif;
                }
                
                .font-quicksand {
                    font-family: 'Quicksand', sans-serif;
                }

                .product-card {
                    position: relative;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .product-card::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, rgba(212, 137, 108, 0.1), rgba(156, 175, 136, 0.1));
                    opacity: 0;
                    transition: opacity 0.4s ease;
                    border-radius: 1.5rem;
                    pointer-events: none;
                }

                .product-card:hover::before {
                    opacity: 1;
                }

                .product-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(58, 58, 58, 0.15);
                }

                .product-image-wrapper {
                    position: relative;
                    overflow: hidden;
                    border-radius: 1.5rem 1.5rem 0 0;
                    background: linear-gradient(135deg, #FFF8F0, #FFFBF7);
                }

                .product-image-wrapper::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to bottom, transparent 0%, rgba(58, 58, 58, 0.05) 100%);
                    pointer-events: none;
                }

                .product-badge {
                    animation: badge-pulse 2s ease-in-out infinite;
                }

                @keyframes badge-pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .stagger-animation {
                    animation: fadeInUp 0.6s ease-out backwards;
                }

                .stagger-animation:nth-child(1) { animation-delay: 0.1s; }
                .stagger-animation:nth-child(2) { animation-delay: 0.15s; }
                .stagger-animation:nth-child(3) { animation-delay: 0.2s; }
                .stagger-animation:nth-child(4) { animation-delay: 0.25s; }
                .stagger-animation:nth-child(5) { animation-delay: 0.3s; }
                .stagger-animation:nth-child(6) { animation-delay: 0.35s; }
                .stagger-animation:nth-child(7) { animation-delay: 0.4s; }
                .stagger-animation:nth-child(8) { animation-delay: 0.45s; }
                .stagger-animation:nth-child(9) { animation-delay: 0.5s; }
                .stagger-animation:nth-child(10) { animation-delay: 0.55s; }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .pagination-button {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .pagination-button:not(:disabled):hover {
                    transform: translateY(-2px);
                }

                .decorative-blob {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(60px);
                    opacity: 0.3;
                    pointer-events: none;
                    animation: float-blob 15s ease-in-out infinite;
                }

                @keyframes float-blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(30px, -30px) scale(1.1); }
                }
            `}</style>

            <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7] py-12 sm:py-16 md:py-20 relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="decorative-blob w-96 h-96 bg-[#9CAF88] top-20 -left-20 absolute"></div>
                <div className="decorative-blob w-80 h-80 bg-[#D4896C] bottom-20 -right-20 absolute" style={{ animationDelay: '5s' }}></div>

                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
                    {/* Header Section */}
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#D4896C]/10 border border-[#D4896C] text-[#D4896C] px-4 sm:px-6 py-2 rounded-full font-quicksand text-xs sm:text-sm font-semibold tracking-wider mb-4 sm:mb-6">
                            <span>🧶</span>
                            <span>HANDCRAFTED COLLECTION</span>
                        </div>
                        
                        <h1 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3A3A3A] mb-3 sm:mb-4 px-4">
                            Our Products
                        </h1>
                        
                        <p className="font-quicksand text-base sm:text-lg text-[#3A3A3A]/70 max-w-2xl mx-auto px-4">
                            Discover our lovingly crafted crochet pieces, each made with premium yarn and attention to detail
                        </p>
                    </div>

                    {/* Products Grid */}
                    {data?.products && data.products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
                            {data.products.map((product: any, index: number) => (
                                <Link 
                                    href={`/products/${product.slug}`} 
                                    key={product.id}
                                    className="product-card stagger-animation bg-white rounded-3xl shadow-lg overflow-hidden group"
                                >
                                    {/* Product Image */}
                                    <div className="product-image-wrapper aspect-square relative">
                                        {product.images && product.images[0] ? (
                                            <Image
                                                src={product.images[0].url}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#D4896C]/20 to-[#9CAF88]/20">
                                                <span className="text-6xl">🧶</span>
                                            </div>
                                        )}
                                        
                                        {/* Badge for Active Status */}
                                        {product.isActive && (
                                            <div className="product-badge absolute top-4 right-4 bg-[#9CAF88] text-white px-3 py-1.5 rounded-full font-quicksand text-xs font-semibold shadow-lg">
                                                AVAILABLE
                                            </div>
                                        )}
                                        
                                        {/* Stock Badge */}
                                        {product.stock && product.stock.quantity <= 5 && product.stock.quantity > 0 && (
                                            <div className="absolute top-4 left-4 bg-[#D4896C] text-white px-3 py-1.5 rounded-full font-quicksand text-xs font-semibold shadow-lg">
                                                Only {product.stock.quantity} left!
                                            </div>
                                        )}
                                        
                                        {product.stock && product.stock.quantity === 0 && (
                                            <div className="absolute inset-0 bg-[#3A3A3A]/80 flex items-center justify-center">
                                                <span className="text-white font-quicksand font-semibold text-lg">OUT OF STOCK</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-6">
                                        {/* Category */}
                                        <div className="text-[#D4896C] font-quicksand text-xs font-semibold tracking-widest uppercase mb-2">
                                            {product.category?.name || 'Uncategorized'}
                                        </div>
                                        
                                        {/* Product Name */}
                                        <h3 className="font-cormorant text-2xl font-bold text-[#3A3A3A] mb-2 group-hover:text-[#D4896C] transition-colors line-clamp-1">
                                            {product.name}
                                        </h3>
                                        
                                        {/* Description */}
                                        <p className="font-quicksand text-sm text-[#3A3A3A]/60 mb-4 line-clamp-2">
                                            {product.description}
                                        </p>
                                        
                                        {/* Price & CTA */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="font-cormorant text-3xl font-bold text-[#3A3A3A]">
                                                    ${(product.price / 100).toFixed(2)}
                                                </span>
                                            </div>
                                            
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4896C] to-[#C69C7B] flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md">
                                                →
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="text-8xl mb-6">🧶</div>
                            <h3 className="font-cormorant text-3xl font-bold text-[#3A3A3A] mb-4">
                                No Products Yet
                            </h3>
                            <p className="font-quicksand text-[#3A3A3A]/60">
                                Check back soon for new handcrafted items!
                            </p>
                        </div>
                    )}

                    {/* Pagination Controls */}
                    {data?.products && data.products.length > 0 && (
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-4">
                            <button 
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="pagination-button px-6 sm:px-8 py-3 sm:py-4 bg-white border-2 border-[#3A3A3A] rounded-full font-quicksand font-semibold text-sm sm:text-base text-[#3A3A3A] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#3A3A3A] hover:text-white shadow-md"
                            >
                                ← Previous
                            </button>
                            
                            <div className="px-5 sm:px-6 py-3 sm:py-4 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-full font-quicksand font-bold text-sm sm:text-base text-white shadow-lg">
                                Page {page}
                            </div>

                            <button 
                                onClick={() => setPage(p => p + 1)}
                                disabled={data?.products.length < limit}
                                className="pagination-button px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-full font-quicksand font-semibold text-sm sm:text-base text-white disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-xl shadow-md"
                            >
                                Next →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}