"use client";

import { useAuth, useUpdateUser, useAddAddress } from "@/features/auth/hooks";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
export default function ProfilePage() {
  const router = useRouter();
  const { data, isLoading } = useAuth();
  const { mutate: updateProfile, isPending: isUpdatingUser } = useUpdateUser();
  const addAddressMutation = useAddAddress();
  const [profileForm, setProfileForm] = useState(() => ({
  name: data.user?.name ?? "",
  email: data.user?.email ?? "",
}));

  const [addressForm, setAddressForm] = useState({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
  if (!data?.user) return;
  const user = data.user.user || data.user;
  setProfileForm(prev => {
    if (prev.name === user.name && prev.email === user.email) {
      return prev;
    }
    return {
      name: user.name || "",
      email: user.email || "",
    };
  });
}, [data]);



  if (isLoading) return <p>Loading...</p>;
  if (!data?.user) {
    router.push("/login");
    return null;
  }

  const user = data.user.user || data.user;
  const addresses = user.addresses ?? [];

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddressMutation.mutate({
      userId: user.id,
      ...addressForm,
    });
  };

  return (
    <div style={{ maxWidth: 700, margin: "20px auto", fontFamily: "sans-serif" }}>
      <h1>Profile Settings</h1>

      {/* USER INFO SECTION */}
      <section style={{ marginBottom: "40px", padding: "20px", border: "1px solid #eee" }}>
        <h2>User Information</h2>
        <form onSubmit={handleUpdateProfile}>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block" }}>Full Name</label>
            <input
              type="text"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block" }}>Email Address</label>
            <input
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <button type="submit" disabled={isUpdatingUser}>
            {isUpdatingUser ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </section>

      <hr />

      {/* SAVED ADDRESSES SECTION */}
      <section style={{ margin: "40px 0" }}>
        <h2>Saved Addresses</h2>
        {addresses.length === 0 ? (
          <p>No addresses saved yet.</p>
        ) : (
          addresses.map((addr: any) => (
            <div key={addr.id} style={{ border: "1px solid #ccc", padding: 15, marginBottom: 10, borderRadius: "4px" }}>
              <strong>{addr.fullName}</strong>
              <p style={{ margin: "5px 0" }}>{addr.line1}{addr.line2 && `, ${addr.line2}`}</p>
              <p style={{ margin: "5px 0" }}>{addr.city}, {addr.state} {addr.postalCode}</p>
              <p style={{ margin: "5px 0" }}>{addr.country}</p>
            </div>
          ))
        )}
      </section>

      <hr />

      {/* ADD ADDRESS SECTION */}
      <section style={{ marginTop: "40px" }}>
        <h2>Add New Address</h2>
        <form onSubmit={handleAddAddress}>
          {Object.entries(addressForm).map(([key, value]) => (
            <div key={key} style={{ marginBottom: "8px" }}>
              <input
                placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                value={value}
                onChange={(e) => setAddressForm({ ...addressForm, [key]: e.target.value })}
                required={key !== "line2"}
                style={{ width: "100%", padding: "8px" }}
              />
            </div>
          ))}
          <button type="submit" disabled={addAddressMutation.isPending}>
            {addAddressMutation.isPending ? "Saving..." : "Save Address"}
          </button>
        </form>
      </section>
    </div>
  );
}