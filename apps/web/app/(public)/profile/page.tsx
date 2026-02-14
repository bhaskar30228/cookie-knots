"use client";

import OtpInput from "@/components/auth/OtpInput";
import { useAuth, useUpdateUser, useAddAddress, useVerifyUser, useVerifyOpt } from "@/features/auth/hooks";
import { Loader2, Mail, X, User, MapPin, Shield, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { data, isLoading } = useAuth();
  const { mutate: updateProfile, isPending: isUpdatingUser } = useUpdateUser();
  const addAddressMutation = useAddAddress();
  const [profileForm, setProfileForm] = useState(() => ({
    name: data?.user?.name ?? "",
    email: data?.user?.email ?? "",
  }));

  // FOR VERIFY
  const { mutate, isPending } = useVerifyUser();
  const [showOtpModal, setShowOtpModal] = useState(false);
  const userId = data?.user?.user?.id;
  const { mutate: verifyMutate, isPending: isVerifying } = useVerifyOpt();
  const isVerified = data?.user?.user?.isEmailVerified;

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#D4896C] animate-spin mx-auto mb-4" />
          <p className="text-[#3A3A3A] font-quicksand font-semibold">Loading your profile...</p>
        </div>
      </div>
    );
  }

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

  function handleVerify() {
    if (!userId) {
      toast.error("User ID not found");
      return;
    }
    mutate(userId, {
      onSuccess: () => {
        setShowOtpModal(true);
      }
    });
  }

  function handleOtpComplete(otp: string) {
    if (!userId) return;
    verifyMutate({ userId, otp }, {
      onSuccess: () => {
        toast.success("Account verified successfully!");
        setShowOtpModal(false);
        router.refresh();
      },
      onError: (err: any) => {
        toast.error(err.message || "Invalid OTP");
      }
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FFFBF7] to-[#FFF5F0] pt-32 pb-24">
      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#3A3A3A]/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-10 shadow-2xl border border-[#E8E2D9] relative animate-[fadeInUp_0.3s_ease-out]">
            <button
              onClick={() => setShowOtpModal(false)}
              className="absolute top-6 right-6 text-[#8C7E6A] hover:text-[#3A3A3A] transition-colors"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#9CAF88]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="text-[#9CAF88]" size={32} />
              </div>
              <h2 className="text-3xl font-cormorant font-bold text-[#3A3A3A] mb-2">Verify Email</h2>
              <p className="text-[#3A3A3A]/70 font-quicksand mb-8">
                We've sent a 6-digit code to your email. Please enter it below to activate your account.
              </p>

              <OtpInput onComplete={handleOtpComplete} disabled={isVerifying} />

              {isVerifying && (
                <div className="mt-6 flex items-center justify-center gap-2 text-[#9CAF88] font-medium font-quicksand">
                  <Loader2 className="animate-spin" size={20} />
                  <span>Verifying...</span>
                </div>
              )}

              <p className="mt-8 text-sm text-[#3A3A3A]/70 font-quicksand">
                Didn't get the code?{' '}
                <button className="text-[#9CAF88] font-bold hover:underline">Resend</button>
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-cormorant font-bold text-[#3A3A3A] mb-2">
                Profile Settings
              </h1>
              <p className="text-[#3A3A3A]/70 font-quicksand">
                Manage your account information and preferences
              </p>
            </div>

            {!isVerified && (
              <button
                onClick={handleVerify}
                disabled={isPending}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white font-quicksand font-semibold rounded-full hover:shadow-lg transition-all disabled:opacity-50"
              >
                {isPending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Shield size={18} />
                    Verify Email
                  </>
                )}
              </button>
            )}
          </div>

          {isVerified && (
            <div className="inline-flex items-center gap-2 bg-[#9CAF88]/10 border border-[#9CAF88] text-[#9CAF88] px-4 py-2 rounded-full font-quicksand text-sm font-semibold">
              <CheckCircle size={16} />
              Email Verified
            </div>
          )}
        </div>

        {/* User Information Section */}
        <section className="mb-8">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-2xl flex items-center justify-center text-white">
                <User size={24} />
              </div>
              <h2 className="text-2xl font-cormorant font-bold text-[#3A3A3A]">
                Personal Information
              </h2>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  placeholder="your.email@example.com"
                />
              </div>

              <button
                type="submit"
                disabled={isUpdatingUser}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#9CAF88] to-[#7C9070] text-white font-quicksand font-bold rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdatingUser ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    Updating...
                  </span>
                ) : (
                  'Update Profile'
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Saved Addresses Section */}
        <section className="mb-8">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-2xl flex items-center justify-center text-white">
                <MapPin size={24} />
              </div>
              <h2 className="text-2xl font-cormorant font-bold text-[#3A3A3A]">
                Saved Addresses
              </h2>
            </div>

            {addresses.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📍</div>
                <p className="text-[#3A3A3A]/60 font-quicksand">No addresses saved yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr: any) => (
                  <div
                    key={addr.id}
                    className="p-6 border-2 border-[#E8E2D9] rounded-2xl hover:border-[#D4896C] transition-colors"
                  >
                    <p className="font-cormorant font-bold text-lg text-[#3A3A3A] mb-2">
                      {addr.fullName}
                    </p>
                    <p className="text-sm text-[#3A3A3A]/70 font-quicksand mb-1">
                      {addr.line1}{addr.line2 && `, ${addr.line2}`}
                    </p>
                    <p className="text-sm text-[#3A3A3A]/70 font-quicksand mb-1">
                      {addr.city}, {addr.state} {addr.postalCode}
                    </p>
                    <p className="text-sm text-[#3A3A3A]/70 font-quicksand">
                      {addr.country}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Add New Address Section */}
        <section>
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 shadow-sm">
            <h3 className="text-xl font-cormorant font-bold text-[#3A3A3A] mb-6">
              Add New Address
            </h3>

            <form onSubmit={handleAddAddress} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={addressForm.fullName}
                    onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                    required
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 234 567 8900"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    required
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  placeholder="123 Main Street"
                  value={addressForm.line1}
                  onChange={(e) => setAddressForm({ ...addressForm, line1: e.target.value })}
                  required
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                  Address Line 2
                </label>
                <input
                  type="text"
                  placeholder="Apartment, suite, etc. (optional)"
                  value={addressForm.line2}
                  onChange={(e) => setAddressForm({ ...addressForm, line2: e.target.value })}
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                    City *
                  </label>
                  <input
                    type="text"
                    placeholder="New York"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    required
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                    State *
                  </label>
                  <input
                    type="text"
                    placeholder="NY"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    required
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    placeholder="10001"
                    value={addressForm.postalCode}
                    onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                    required
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2 font-quicksand uppercase tracking-wider">
                  Country *
                </label>
                <input
                  type="text"
                  placeholder="United States"
                  value={addressForm.country}
                  onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                  required
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#9CAF88] focus:ring-4 focus:ring-[#9CAF88]/10 outline-none transition-all font-quicksand"
                />
              </div>

              <button
                type="submit"
                disabled={addAddressMutation.isPending}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white font-quicksand font-bold rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addAddressMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    Saving Address...
                  </span>
                ) : (
                  'Save Address'
                )}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}