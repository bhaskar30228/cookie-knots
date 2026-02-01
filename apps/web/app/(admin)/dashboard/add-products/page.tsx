"use client";
import { useAdminCreateProduct } from "@/features/admin/product/hooks";
import React from "react";
export default function AddProductsPage() {
    const{ mutate, isPending, isError, error } = useAdminCreateProduct();
    const [productName, setProductName] = React.useState("");
    const [price, setPrice] = React.useState(0);
    const [description, setDescription] = React.useState("");
    const [slug, setSlug] = React.useState("");
    const [imageUrl, setImageUrl] = React.useState("");
    const handleAddProduct = () => {
        const formattedImages = imageUrl
        .filter((url) => url.trim() !== "") // Remove empty inputs
        .map((url) => ({
            url: url,
            altText: productName, // Provide the required object structure
            order: 1
        }));
        mutate({ name:productName, price, description, slug, images:formattedImages });
    };
    return (
        <div>
            <h1 className="text-2xl font-bold">Add Products</h1>
            <form className="mt-4">
                <div className="mb-4">
                    <label className="block mb-2">Product Name</label>
                    <input type="text" className="w-full p-2 border rounded" value={productName} onChange={(e) => setProductName(e.target.value)} />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Price</label>
                    <input type="number" className="w-full p-2 border rounded" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Description</label>
                    <textarea className="w-full p-2 border rounded" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Slug</label>
                    <input type="text" className="w-full p-2 border rounded" value={slug} onChange={(e) => setSlug(e.target.value)} />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Image Url</label>
                    <input type="text" className="w-full p-2 border rounded" value={imageUrl[0]} onChange={(e) => setImageUrl([e.target.value])} />
                </div>
                <button
                    type="button"
                    onClick={() => handleAddProduct()}
                    
                >
                    {isPending ? "Adding Product..." : "Add Product"}
                </button>
                {isError && <p className="text-red-500 mt-4">Error: {error?.message}</p>}
            </form>
        </div>
    );
}