"use client";

import { useAuth } from "@/features/auth/hooks";
import { useAddAddress } from "@/features/auth/hooks";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const { data, isLoading } = useAuth();
  const addAddress = useAddAddress();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  console.log(data,"yeh hai data")
  if (isLoading) return <p>Loading...</p>;

  if (!data?.user) {
    router.push("/login");
    return null;
  }

  const user = data.user.user;
  console.log(user,"user user")
  const addresses = user.addresses ?? [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress.mutate({
      userId: user.id,
      ...form,
    });
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto" }}>
      <h1>Profile</h1>

      {/* USER INFO */}
      <section>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </section>

      <hr />

      {/* ADDRESSES */}
      <section>
        <h2>Saved Addresses</h2>

        {addresses.length === 0 && <p>No addresses saved.</p>}

        {addresses.map((addr: any) => (
          <div
            key={addr.id}
            style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
          >
            <p>{addr.fullName}</p>
            <p>{addr.line1}{addr.line2 && `, ${addr.line2}`}</p>
            <p>{addr.city}, {addr.state} {addr.postalCode}</p>
            <p>{addr.country}</p>
          </div>
        ))}
      </section>

      <hr />

      {/* ADD ADDRESS FORM */}
      <section>
        <h2>Add Address</h2>

        <form onSubmit={handleSubmit}>
          {Object.entries(form).map(([key, value]) => (
            <input
              key={key}
              placeholder={key}
              value={value}
              onChange={(e) =>
                setForm({ ...form, [key]: e.target.value })
              }
              required={key !== "line2"}
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
          ))}

          <button type="submit" disabled={addAddress.isPending}>
            {addAddress.isPending ? "Saving..." : "Save Address"}
          </button>
        </form>
      </section>
    </div>
  );
}
