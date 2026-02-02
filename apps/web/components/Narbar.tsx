"use client";
import  { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth, useLogout } from '@/features/auth/hooks';
import toast from 'react-hot-toast';

export function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const { mutate, isPending } = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: auth } = useAuth();


  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuOpen && !(event.target as Element).closest('nav')) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Shop Knots', href: '/shop' },
    { name: 'Custom Orders', href: '/custom' },
    { name: 'About Us', href: '/about' },
  ];

  const handleLogoutConfirm = () => {
  toast.custom((t) => (
    <div
      className={`${
        t.visible ? "animate-enter" : "animate-leave"
      } bg-white shadow-2xl rounded-xl p-4 flex flex-col gap-3 w-72`}
    >
      <p className="text-sm font-semibold text-gray-800">
        Do you want to logout?
      </p>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => toast.dismiss(t.id)}
          className="px-3 py-1.5 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
        >
          No
        </button>

        <button
          onClick={() => {
            mutate();
            toast.dismiss(t.id);
          }}
          disabled={isPending}
          className="px-3 py-1.5 text-sm rounded-md bg-orange-600 text-white hover:bg-orange-700 disabled:opacity-50"
        >
          {isPending ? "Logging out..." : "Yes"}
        </button>
      </div>
    </div>
  ));
};


  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      <nav className={`
        w-full transition-all duration-500 border-b-2 shadow-lg
        ${isScrolled 
          ? 'bg-white/95 backdrop-blur-xl border-orange-200 shadow-2xl py-3' 
          : 'bg-white/85 backdrop-blur-md border-orange-100 shadow-lg py-4'}
      `}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 border-2 border-orange-300 overflow-hidden shadow-lg group-hover:rotate-12 transition-transform duration-500">
              <div className="relative h-full w-full">
                <Image 
                  src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png" 
                  alt="Cookie Knots Logo" 
                  fill
                  className="object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900 tracking-tight leading-none">
                Cookie <span className="text-orange-600">Knots</span>
              </span>
              <span className="text-[10px] font-semibold text-orange-500 uppercase tracking-[0.2em] mt-1">
                Handcrafted with love
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  href={item.href}
                  className="relative text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors py-2 group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-orange-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-orange-300 blur-[2px] rounded-full transition-all duration-500 delay-75 group-hover:w-full opacity-70"></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button 
              aria-label="Shopping cart"
              className="p-3 rounded-full bg-orange-50 text-gray-800 hover:bg-orange-100 transition-all duration-300 relative shadow-sm hover:shadow-md group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-xs font-bold text-white shadow-lg animate-pulse">
                3
              </span>
            </button>
            {auth?
            <button  onClick={handleLogoutConfirm} className="hidden sm:block px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-sm font-bold rounded-full hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 hover:-translate-y-0.5">
              {isPending ? "Logging out..." : "Logout"}
            </button>
            :<button onClick={()=>router.push("/login")} className="hidden sm:block px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-sm font-bold rounded-full hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 hover:-translate-y-0.5">
              SignIn
            </button>
            }
            {/* Mobile Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="md:hidden p-3 rounded-full bg-orange-50 text-gray-800 hover:bg-orange-100 transition-colors shadow-sm"
            >
              <div className="w-6 flex flex-col items-center justify-center gap-1.5">
                <span className={`h-0.5 w-6 bg-gray-800 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`h-0.5 bg-gray-800 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 w-0' : 'w-5'}`}></span>
                <span className={`h-0.5 w-6 bg-gray-800 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`
          md:hidden mt-4 mx-4 bg-gradient-to-b from-white to-orange-50/50 rounded-2xl p-6 shadow-xl border border-orange-100 backdrop-blur-xl transition-all duration-300 origin-top overflow-hidden
          ${mobileMenuOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible p-0'}
        `}>
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-lg font-semibold text-gray-800 p-4 hover:bg-white/80 rounded-2xl transition-all hover:shadow-md active:scale-[0.99]"
                >
                  <div className="h-1 w-3 bg-orange-400 rounded-full"></div>
                  {item.name}
                </Link>
              </li>
            ))}
            <hr className="border-orange-100 my-4" />
            <button className="w-full py-4 bg-gradient-to-r from-orange-100 to-orange-50 text-orange-900 font-bold rounded-2xl hover:from-orange-200 hover:to-orange-100 transition-all shadow-md active:scale-[0.99]">
              My Account
            </button>
          </ul>
        </div>

      </nav>
    </header>
  );
}