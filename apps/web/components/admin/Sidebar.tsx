"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    {
      title: "Dashboard",
      icon: "📊",
      href: "/admin/dashboard",
    },
    {
      title: "Products",
      icon: "🧶",
      items: [
        { title: "All Products", href: "/dashboard/all-products" },
        { title: "Add Product", href: "/dashboard/add-products" },
        { title: "Upload Images", href: "/dashboard/upload-image" },
      ],
    },
    {
      title: "Categories",
      icon: "📁",
      items: [
        { title: "All Categories", href: "/dashboard/all-categories" },
        { title: "Add Category", href: "/dashboard/add-category" },
      ],
    },
    {
      title: "Orders",
      icon: "📦",
      href: "/dashboard/orders",
    },
    {
      title: "Customers",
      icon: "👥",
      href: "/dashboard/customers",
    },
    {
      title: "Settings",
      icon: "⚙️",
      href: "/dashboard/settings",
    },
  ];

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
        
        .sidebar-link {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sidebar-link:hover {
          transform: translateX(4px);
        }

        .sidebar-link.active {
          background: linear-gradient(135deg, rgba(212, 137, 108, 0.1), rgba(156, 175, 136, 0.1));
          border-left: 3px solid #D4896C;
        }

        .sub-link {
          transition: all 0.2s ease;
        }

        .sub-link:hover {
          padding-left: 1rem;
        }

        .sub-link.active {
          background: rgba(212, 137, 108, 0.08);
          color: #D4896C;
          font-weight: 600;
        }
      `}</style>

      <aside
        className={`${
          collapsed ? "w-20" : "w-72"
        } min-h-screen bg-gradient-to-b from-white to-[#FFF8F0] border-r border-[#3A3A3A]/10 transition-all duration-300 flex flex-col shadow-sm`}
      >
        {/* Header / Logo */}
        <div className="p-6 border-b border-[#3A3A3A]/10">
          <Link href="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity" />
              <Image
                src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png"
                alt="Cookie Knots"
                width={40}
                height={40}
                className="relative rounded-full"
              />
            </div>
            {!collapsed && (
              <div>
                <h2 className="font-bold text-[#3A3A3A] text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Cookie Knots
                </h2>
                <p className="text-xs text-[#D4896C] font-semibold tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  ADMIN PANEL
                </p>
              </div>
            )}
          </Link>

          {/* Collapse Toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute top-6 -right-3 w-6 h-6 bg-white border border-[#3A3A3A]/10 rounded-full flex items-center justify-center hover:bg-[#D4896C] hover:text-white transition-all shadow-sm"
          >
            {collapsed ? "→" : "←"}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item, index) => (
            <div key={index}>
              {item.href ? (
                // Single Link
                <Link
                  href={item.href}
                  className={`sidebar-link flex items-center gap-3 px-4 py-3 rounded-xl text-[#3A3A3A] hover:bg-[#FFF8F0]/50 ${
                    pathname === item.href ? "active" : ""
                  }`}
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  <span className="text-xl">{item.icon}</span>
                  {!collapsed && (
                    <span className="font-medium text-sm">{item.title}</span>
                  )}
                </Link>
              ) : (
                // Expandable Section
                <div>
                  <div className="flex items-center gap-3 px-4 py-3 text-[#3A3A3A]/60 font-semibold text-xs tracking-wider uppercase">
                    <span className="text-lg">{item.icon}</span>
                    {!collapsed && <span>{item.title}</span>}
                  </div>
                  {!collapsed && item.items && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.items.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          className={`sub-link block px-4 py-2 rounded-lg text-sm text-[#3A3A3A]/80 hover:bg-[#FFF8F0] ${
                            pathname === subItem.href ? "active" : ""
                          }`}
                          style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                          {subItem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-[#3A3A3A]/10">
            <div className="bg-gradient-to-br from-[#D4896C]/10 to-[#9CAF88]/10 rounded-xl p-4">
              <p className="text-xs text-[#3A3A3A]/70 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Need help?
              </p>
              <Link
                href="/admin/support"
                className="text-sm font-semibold text-[#D4896C] hover:text-[#C69C7B] transition-colors"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Contact Support →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}