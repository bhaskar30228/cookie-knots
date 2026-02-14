"use client";

import { useAdminUploadImage } from "@/features/admin/images/hooks";
import { useAdminProducts } from "@/features/admin/product/hooks";
import { useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import PageHeader from "@/components/admin/PageHeader";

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
    <div className="min-h-screen bg-[#FDFBF7]">
      <PageHeader
        title="Upload Product Image"
        subtitle="Add beautiful photos to showcase your handcrafted products"
        icon="📷"
      />

      <main className="max-w-[1600px] mx-auto px-8 md:px-12 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 md:p-12 shadow-sm">
            <form onSubmit={handleUpload} className="space-y-8">
              {/* Product Selection */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Select Product *
                </label>
                <div className="relative">
                  <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all appearance-none cursor-pointer text-[#2C362B] font-medium"
                    disabled={isLoadingProducts}
                  >
                    <option value="">Choose a product to attach image</option>
                    {productsData?.products?.map((product: any) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#8C7E6A]">
                    ▼
                  </div>
                </div>
              </div>

              {/* File Upload Area */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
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
                    <div className="border-3 border-dashed border-[#E8E2D9] rounded-3xl p-16 md:p-20 flex flex-col items-center justify-center hover:bg-[#F9F7F2] hover:border-[#D1A084] transition-all cursor-pointer">
                      <div className="w-24 h-24 bg-gradient-to-br from-[#D1A084]/20 to-[#7C9070]/20 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <span className="text-5xl">📸</span>
                      </div>
                      <p className="font-bold text-[#2C362B] text-lg mb-2">
                        Drop your image here or click to browse
                      </p>
                      <p className="text-sm text-[#8C7E6A]">
                        Supports: JPG, PNG, WEBP (Max 5MB)
                      </p>
                    </div>
                  ) : (
                    <div className="border-3 border-[#7C9070] rounded-3xl p-6 bg-[#F9F7F2]">
                      <div className="relative aspect-video rounded-2xl overflow-hidden bg-white mb-4 shadow-inner">
                        <Image
                          src={preview}
                          alt="Preview"
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-[#2C362B]">{file?.name}</p>
                          <p className="text-sm text-[#8C7E6A] mt-1">
                            {file && (file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFileChange(null);
                          }}
                          className="px-6 py-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-bold text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-3 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                  <span className="text-blue-600 text-xl">ℹ️</span>
                  <p className="text-sm text-blue-800 font-medium">
                    Images will be automatically optimized and uploaded to Cloudinary
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending || !file || !selectedProductId}
                className="w-full px-8 py-5 bg-gradient-to-br from-[#D1A084] to-[#C28E72] text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-lg text-lg"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Uploading to Cloud...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-3">
                    <span>☁️</span>
                    Upload and Link to Product
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Tips Card */}
          <div className="mt-8 bg-white rounded-3xl border border-[#E8E2D9] p-8 shadow-sm">
            <h3 className="font-bold text-[#2C362B] mb-4 text-lg flex items-center gap-2">
              <span>📸</span> Photo Tips
            </h3>
            <ul className="space-y-3 text-[#8C7E6A]">
              <li className="flex items-start gap-3">
                <span className="text-[#D1A084] text-lg">•</span>
                <span>Use natural lighting for the best results</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#D1A084] text-lg">•</span>
                <span>Show your product from multiple angles</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#D1A084] text-lg">•</span>
                <span>Use a clean, simple background to highlight your work</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#D1A084] text-lg">•</span>
                <span>Square images (1:1 ratio) work best for product grids</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}