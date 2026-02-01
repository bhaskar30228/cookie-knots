"use client";
import { useProducts } from "@/features/product/hooks";

export default function ProductsPage() {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading products: {error.message}</p>;

  // Check if data exists and has the products property
  const products = data?.products || [];

  return (
    <div>
      <button onClick={() => {/* ... */}}>Add Product</button>

      {products.length > 0 ? (
        products.map((p: any) => (
          <div key={p.id}>{p.name}</div>
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}