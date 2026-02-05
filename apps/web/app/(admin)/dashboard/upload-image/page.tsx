"use client";

import { useAdminUploadImage } from "@/features/admin/images/hooks";
import { useAdminProducts } from "@/features/admin/product/hooks";
import { useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";

export default function UploadImagePage() {
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const { data: productsData, isLoading: isLoadingProducts } = useAdminProducts();
  const { mutate, isPending } = useAdminUploadImage();

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProductId) return toast.error("Please select a product");
    if (!file) return toast.error("Please select an image");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("productId", selectedProductId);

    mutate(formData, {
      onSuccess: () => {
        setFile(null);
        setPreview(null);
        setSelectedProductId("");
      },
    });
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
      `}</style>

      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4896C] to-[#9CAF88] rounded-xl flex items-center justify-center text-2xl shadow-md">
              📷
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Upload Product Image
              </h1>
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Add beautiful photos to showcase your handcrafted products
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 p-8">
          <form onSubmit={handleUpload} className="space-y-6">
            {/* Product Selection */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Select Product *
              </label>
              <div className="relative">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all appearance-none cursor-pointer"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                  disabled={isLoadingProducts}
                >
                  <option value="">Choose a product to attach image</option>
                  {productsData?.products?.map((product: any) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#3A3A3A]/40">
                  ▼
                </div>
              </div>
            </div>

            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Product Image *
              </label>
              
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                />

                {!preview ? (
                  // Upload Prompt
                  <div className="border-2 border-dashed border-[#D4896C]/30 rounded-2xl p-12 flex flex-col items-center justify-center hover:bg-[#FFF8F0]/50 hover:border-[#D4896C] transition-all">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#D4896C]/10 to-[#9CAF88]/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-4xl">📸</span>
                    </div>
                    <p className="font-semibold text-[#3A3A3A] mb-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Drop your image here or click to browse
                    </p>
                    <p className="text-xs text-[#3A3A3A]/50" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                      Supports: JPG, PNG, WEBP (Max 5MB)
                    </p>
                  </div>
                ) : (
                  // Image Preview
                  <div className="border-2 border-[#9CAF88]/30 rounded-2xl p-4 bg-[#FFF8F0]/30 hover:border-[#9CAF88] transition-all">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-white mb-3">
                      <Image
                        src={preview}
                        alt="Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm text-[#3A3A3A]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                          {file?.name}
                        </p>
                        <p className="text-xs text-[#3A3A3A]/50">
                          {file && (file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFileChange(null);
                        }}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-xl p-3">
                <span className="text-blue-600">ℹ️</span>
                <p className="text-xs text-blue-800" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Images will be automatically optimized and uploaded to Cloudinary
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending || !file || !selectedProductId}
                className="w-full px-6 py-4 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-md"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Uploading to Cloud...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>☁️</span>
                    Upload and Link to Product
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Tips Card */}
        <div className="mt-6 bg-gradient-to-br from-[#D4896C]/10 to-[#9CAF88]/10 rounded-xl p-6 border border-[#D4896C]/20">
          <h3 className="font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            📸 Photo Tips
          </h3>
          <ul className="space-y-2 text-sm text-[#3A3A3A]/70" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            <li className="flex items-start gap-2">
              <span className="text-[#D4896C] mt-0.5">•</span>
              <span>Use natural lighting for the best results</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D4896C] mt-0.5">•</span>
              <span>Show your product from multiple angles</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D4896C] mt-0.5">•</span>
              <span>Use a clean, simple background to highlight your work</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D4896C] mt-0.5">•</span>
              <span>Square images (1:1 ratio) work best for product grids</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}