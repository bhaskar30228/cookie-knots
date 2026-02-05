"use client";

import { useState } from "react";
import { useAdminProducts } from "@/features/admin/product/hooks";
import Link from "next/link";
import Image from "next/image";

export default function AllProductsPage() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading } = useAdminProducts({ page, limit });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#D4896C] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#3A3A3A] font-semibold" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
        
        .product-row {
          transition: all 0.2s ease;
        }
        
        .product-row:hover {
          background: #FFF8F0;
          transform: translateX(4px);
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-xl flex items-center justify-center text-2xl shadow-md">
              🧶
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                All Products
              </h1>
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Manage your handcrafted product collection
              </p>
            </div>
          </div>

          <Link
            href="/admin/dashboard/add-products"
            className="px-6 py-3 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all shadow-md flex items-center gap-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            <span>✨</span>
            Add Product
          </Link>
        </div>

        {/* Products Table */}
        {data?.products && data.products.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-[#FFF8F0] to-white border-b border-[#3A3A3A]/10">
                    <th className="text-left px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Product
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Category
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Price
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Stock
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Status
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-bold text-[#3A3A3A]/70 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.products.map((product: any) => (
                    <tr key={product.id} className="product-row border-b border-[#3A3A3A]/5">
                      {/* Product Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-gradient-to-br from-[#D4896C]/20 to-[#9CAF88]/20 flex-shrink-0">
                            {product.images?.[0] ? (
                              <Image
                                src={product.images[0].url}
                                alt={product.name}
                                width={56}
                                height={56}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-2xl">
                                🧶
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-[#3A3A3A]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                              {product.name}
                            </p>
                            <p className="text-xs text-[#3A3A3A]/50 mt-0.5">
                              {product.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 bg-[#9CAF88]/10 text-[#9CAF88] rounded-full text-xs font-semibold" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {product.category?.name || "Uncategorized"}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          ${(product.price / 100).toFixed(2)}
                        </p>
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">
                        {product.stock ? (
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            product.stock.quantity > 10
                              ? "bg-green-50 text-green-700"
                              : product.stock.quantity > 0
                              ? "bg-yellow-50 text-yellow-700"
                              : "bg-red-50 text-red-700"
                          }`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                            {product.stock.quantity} units
                          </span>
                        ) : (
                          <span className="text-[#3A3A3A]/40 text-sm">No stock data</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          product.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/admin/dashboard/all-products/${product.id}`}
                          className="inline-flex items-center gap-1 px-4 py-2 bg-[#D4896C]/10 text-[#D4896C] rounded-lg hover:bg-[#D4896C] hover:text-white transition-all font-semibold text-sm"
                          style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                          <span>✏️</span>
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#FFF8F0] to-white border-t border-[#3A3A3A]/10 flex items-center justify-between">
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Showing {data.products.length} products
              </p>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-[#3A3A3A]/20 rounded-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-semibold"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  ← Previous
                </button>

                <span className="px-4 py-2 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white rounded-lg font-bold text-sm">
                  {page}
                </span>

                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={data.products.length < limit}
                  className="px-4 py-2 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white rounded-lg hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-semibold"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Empty State
          <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 p-16 text-center">
            <div className="text-7xl mb-6">🧶</div>
            <h3 className="text-2xl font-bold text-[#3A3A3A] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Products Yet
            </h3>
            <p className="text-[#3A3A3A]/60 mb-8" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Start by adding your first handcrafted product
            </p>
            <Link
              href="/admin/dashboard/add-products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all shadow-md"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              <span>✨</span>
              Add Your First Product
            </Link>
          </div>
        )}
      </div>
    </>
  );
}