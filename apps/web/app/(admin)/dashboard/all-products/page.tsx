"use client";

import { useState } from "react";
import { useAdminProducts } from "@/features/admin/product/hooks";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/admin/PageHeader";
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Package, 
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Loader2
} from "lucide-react";

export default function AllProductsPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const limit = 10;

  const { data, isLoading } = useAdminProducts({ page, limit });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7]">
        <PageHeader title="All Products" subtitle="Manage your handcrafted product collection" />
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="w-10 h-10 text-[#7C9070] animate-spin mb-4" />
          <p className="text-[#8C7E6A] font-medium italic">Unraveling your collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header with tan colored Action Button */}
      <PageHeader
        title="All Products"
        subtitle={`${data?.products?.length || 0} total entries found`}
        actions={
          <Link
            href="/admin/dashboard/add-products"
            className="px-6 py-3 bg-[#D1A084] text-white font-bold rounded-full hover:bg-[#C28E72] shadow-lg shadow-[#D1A084]/20 transition-all flex items-center gap-2 text-sm"
          >
            <Plus size={18} />
            Add New Product
          </Link>
        }
      />

      {/* Main Content Container with proper Margin & Padding */}
      <main className="max-w-[1600px] mx-auto p-8 md:p-12">
        
        {/* Search Bar Area */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative w-full max-w-2xl group">
            <input
              type="text"
              placeholder="Search by name, slug, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-[#E8E2D9] rounded-2xl outline-none focus:ring-4 focus:ring-[#7C9070]/5 focus:border-[#7C9070] transition-all text-[#2C362B]"
            />
          </div>
          <div className="text-sm font-bold text-[#8C7E6A] uppercase tracking-widest bg-white px-4 py-2 rounded-lg border border-[#E8E2D9]">
            Displaying: {data?.products?.length || 0} items
          </div>
        </div>

        {/* Table Container */}
        {data?.products && data.products.length > 0 ? (
          <div className="bg-white rounded-[2.5rem] border border-[#E8E2D9] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F9F7F2] border-b border-[#E8E2D9]">
                    <th className="text-left px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Product</th>
                    <th className="text-left px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Category</th>
                    <th className="text-left px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Price</th>
                    <th className="text-left px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Stock</th>
                    <th className="text-left px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Status</th>
                    <th className="text-right px-8 py-5 text-xs font-black text-[#2C362B] uppercase tracking-[0.2em]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE9]">
                  {data.products.map((product: any) => (
                    <tr key={product.id} className="hover:bg-[#FDFBF7] transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-[#F9F7F2] border border-[#E8E2D9] flex-shrink-0 group-hover:scale-105 transition-transform">
                            {product.images?.[0] ? (
                              <Image
                                src={product.images[0].url}
                                alt={product.name}
                                width={56}
                                height={56}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#D1C7B7]">
                                <ImageIcon size={24} />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-serif font-bold text-[#2C362B] text-lg">{product.name}</p>
                            <p className="text-xs text-[#8C7E6A] font-medium tracking-tight truncate">{product.slug}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-8 py-5">
                        <span className="inline-flex px-3 py-1 bg-[#F0F4EE] text-[#7C9070] rounded-full text-xs font-bold uppercase tracking-wider">
                          {product.category?.name || "Uncategorized"}
                        </span>
                      </td>

                      <td className="px-8 py-5">
                        <p className="font-bold text-[#2C362B] text-base">
                          ₹{(product.price / 100).toLocaleString('en-IN')}
                        </p>
                      </td>

                      <td className="px-8 py-5">
                        <div className="flex flex-col gap-1">
                          <span className={`text-xs font-black uppercase tracking-widest ${
                            product.stock?.quantity > 10 ? "text-green-600" : "text-red-500"
                          }`}>
                            {product.stock?.quantity || 0} in stock
                          </span>
                          <div className="w-20 h-1 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${product.stock?.quantity > 10 ? "bg-green-500" : "bg-red-400"}`}
                              style={{ width: `${Math.min(product.stock?.quantity * 2, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                           <div className={`w-2 h-2 rounded-full ${product.isActive ? 'bg-[#7C9070]' : 'bg-gray-300'}`} />
                           <span className={`text-sm font-bold ${product.isActive ? 'text-[#2C362B]' : 'text-gray-400'}`}>
                             {product.isActive ? "Active" : "Inactive"}
                           </span>
                        </div>
                      </td>

                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <Link
                            href={`/admin/dashboard/all-products/${product.id}`}
                            className="p-3 bg-[#F9F7F2] text-[#7C9070] hover:bg-[#7C9070] hover:text-white rounded-xl transition-all shadow-sm"
                            title="Edit Product"
                          >
                            <Edit3 size={18} />
                          </Link>
                          <button
                            className="p-3 bg-[#FFF5F5] text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm"
                            title="Delete Product"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination with updated style */}
            <div className="px-8 py-6 bg-[#FDFBF7] border-t border-[#E8E2D9] flex items-center justify-between">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#2C362B] bg-white border border-[#E8E2D9] rounded-full hover:bg-[#F9F7F2] disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronLeft size={18} /> Previous
              </button>

              <div className="flex items-center gap-2">
                 <span className="text-[#8C7E6A] font-medium italic font-serif">Page</span>
                 <span className="w-10 h-10 flex items-center justify-center bg-[#7C9070] text-white rounded-full font-bold shadow-md shadow-[#7C9070]/20">
                    {page}
                 </span>
              </div>

              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={data.products.length < limit}
                className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#2C362B] bg-white border border-[#E8E2D9] rounded-full hover:bg-[#F9F7F2] disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] border border-[#E8E2D9] p-24 text-center">
            <div className="w-24 h-24 bg-[#F9F7F2] rounded-full flex items-center justify-center mx-auto mb-6">
               <Package size={48} className="text-[#D1C7B7]" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#2C362B] mb-2">Your collection is empty</h3>
            <p className="text-[#8C7E6A] mb-8 italic">Time to start weaving some magic!</p>
            <Link
              href="/admin/dashboard/add-products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D1A084] text-white font-bold rounded-full hover:bg-[#C28E72] shadow-xl shadow-[#D1A084]/20 transition-all"
            >
              <Plus size={20} />
              Add Your First Piece
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}