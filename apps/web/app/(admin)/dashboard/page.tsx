"use client";

import PageHeader from "@/components/admin/PageHeader";
import Link from "next/link";
import { 
  ShoppingBag, FolderTree, Package, IndianRupee, 
  PlusCircle, Image as ImageIcon, TrendingUp, 
  Clock, ChevronRight, LayoutDashboard 
} from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Products",
      value: "24",
      icon: <ShoppingBag size={24} />,
      bgColor: "bg-[#F0F4EE]", 
      iconColor: "text-[#7C9070]",
    },
    {
      title: "Total Categories",
      value: "8",
      icon: <FolderTree size={24} />,
      bgColor: "bg-[#FDF3EE]", 
      iconColor: "text-[#D1A084]",
    },
    {
      title: "Total Orders",
      value: "156",
      icon: <Package size={24} />,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      title: "Total Revenue",
      value: "₹12,450",
      icon: <IndianRupee size={24} />,
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
  ];

  const quickActions = [
    { title: "Add Product", href: "/admin/dashboard/add-products", icon: <PlusCircle size={22} />, color: "text-[#7C9070]" },
    { title: "Add Category", href: "/admin/dashboard/add-category", icon: <FolderTree size={22} />, color: "text-[#D1A084]" },
    { title: "Upload Images", href: "/admin/dashboard/upload-image", icon: <ImageIcon size={22} />, color: "text-blue-500" },
    { title: "View Orders", href: "/admin/dashboard/orders", icon: <Package size={22} />, color: "text-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* 1. Header with proper alignment */}
      <PageHeader
        title="Store Overview"
        subtitle="Manage your handmade crochet business and track sales."
      />

      {/* 2. Content Area with ample breathing room (Padding) */}
      <main className="max-w-[1600px] mx-auto p-8 md:p-12 space-y-16">
        
        {/* STATS SECTION */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-[2.5rem] border border-[#E8E2D9] p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`w-16 h-16 ${stat.bgColor} rounded-3xl flex items-center justify-center ${stat.iconColor} transition-transform group-hover:rotate-6`}>
                  {stat.icon}
                </div>
                <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <TrendingUp size={12} /> +12%
                </div>
              </div>
              <h3 className="text-xs font-black text-[#8C7E6A] uppercase tracking-[0.2em] mb-2">{stat.title}</h3>
              <p className="text-4xl font-serif font-bold text-[#2C362B]">{stat.value}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* QUICK MANAGEMENT */}
          <section className="lg:col-span-7 space-y-8">
             <div className="flex items-center gap-3">
                <div className="h-8 w-1.5 bg-[#7C9070] rounded-full" />
                <h2 className="text-3xl font-serif font-bold text-[#2C362B]">Quick Management</h2>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className="flex items-center justify-between p-8 bg-white border border-[#E8E2D9] rounded-[2rem] hover:border-[#7C9070] hover:shadow-xl transition-all group"
                  >
                    <div className="flex items-center gap-6">
                        <div className={`p-4 rounded-2xl bg-[#F9F7F2] ${action.color} group-hover:scale-110 transition-transform`}>
                           {action.icon}
                        </div>
                        <span className="font-bold text-[#2C362B] text-xl tracking-tight">{action.title}</span>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#E8E2D9] group-hover:text-[#7C9070] group-hover:translate-x-2 transition-all" />
                  </Link>
                ))}
             </div>
          </section>

          {/* RECENT ACTIVITY TIMELINE */}
          <section className="lg:col-span-5 bg-white rounded-[3rem] border border-[#E8E2D9] p-10 shadow-sm relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDF3EE] rounded-bl-full opacity-50" />
            
            <div className="flex items-center gap-3 mb-12 relative z-10">
                <Clock className="text-[#7C9070]" size={24} />
                <h2 className="text-2xl font-serif font-bold text-[#2C362B]">Recent Activity</h2>
            </div>
            
            <div className="relative space-y-12 before:absolute before:inset-0 before:ml-[21px] before:-translate-x-px before:h-full before:w-0.5 before:bg-[#F2EFE9]">
              
              <ActivityRow 
                icon={<PlusCircle size={20} />} 
                title="New product added" 
                detail="Amigurumi Bear" 
                time="2h ago" 
                color="bg-[#7C9070]" 
              />
              <ActivityRow 
                icon={<ShoppingBag size={20} />} 
                title="New order received" 
                detail="Order #882170 - ₹1,200" 
                time="5h ago" 
                color="bg-[#D1A084]" 
              />
              <ActivityRow 
                icon={<ImageIcon size={20} />} 
                title="Images uploaded" 
                detail="4 photos for 'Cookie Set'" 
                time="Yesterday" 
                color="bg-blue-400" 
              />

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

function ActivityRow({ icon, title, detail, time, color }: any) {
  return (
    <div className="relative flex items-start justify-between gap-4 group">
      <div className="flex items-start gap-6">
        <div className={`relative flex items-center justify-center w-11 h-11 ${color} text-white rounded-2xl shadow-lg z-10 shrink-0`}>
          {icon}
        </div>
        <div>
          <p className="text-lg font-bold text-[#2C362B] leading-none mb-1">{title}</p>
          <p className="text-sm text-[#8C7E6A] font-medium">{detail}</p>
        </div>
      </div>
      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-1">{time}</span>
    </div>
  );
}